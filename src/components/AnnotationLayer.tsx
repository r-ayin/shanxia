import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, MessageSquarePlus, Pencil, Trash2, X } from 'lucide-react';
import { assetGroups } from '../content';

type AnnotationRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type AnnotationIntent = 'modify' | 'add' | 'remove' | 'question';

type ElementSnapshot = {
  selector: string;
  tagName: string;
  id: string;
  className: string;
  text: string;
  assetCode: string;
};

type AnnotationContext = {
  url: string;
  title: string;
  createdFromViewport: { width: number; height: number };
  scroll: { x: number; y: number };
  documentSize: { width: number; height: number };
  rectDocument: AnnotationRect;
  rectViewport: AnnotationRect;
  rectPercent: AnnotationRect;
  centerViewport: { x: number; y: number };
  centerDocument: { x: number; y: number };
  target: ElementSnapshot | null;
  section: ElementSnapshot | null;
};

type Annotation = {
  id: string;
  code: string;
  intent: AnnotationIntent;
  note: string;
  rect: AnnotationRect;
  context: AnnotationContext;
  createdAt: string;
};

type AnnotationForm = {
  code: string;
  intent: AnnotationIntent;
  note: string;
};

const STORAGE_KEY = 'experience-change-annotations-v2';

const emptyForm: AnnotationForm = {
  code: 'NEW-000',
  intent: 'add',
  note: '',
};

const intentLabels: Record<AnnotationIntent, string> = {
  modify: '修改已有',
  add: '新增内容',
  remove: '删除/隐藏',
  question: '问题/待确认',
};

export function AnnotationLayer() {
  const [enabled, setEnabled] = useState(false);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [draft, setDraft] = useState<AnnotationRect | null>(null);
  const [pendingRect, setPendingRect] = useState<AnnotationRect | null>(null);
  const [pendingContext, setPendingContext] = useState<AnnotationContext | null>(null);
  const [editing, setEditing] = useState<Annotation | null>(null);
  const [form, setForm] = useState<AnnotationForm>(emptyForm);
  const [scroll, setScroll] = useState({ x: 0, y: 0 });
  const [syncState, setSyncState] = useState('未标注');
  const [subjectRects, setSubjectRects] = useState<AnnotationRect[]>([]);
  const [subjectState, setSubjectState] = useState('选择主体后会高亮页面中对应部分');
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasHydratedRef = useRef(false);

  const codeOptions = useMemo(() => {
    const assetOptions = assetGroups.flatMap((group) =>
      group.items.map((item) => ({
        code: item.code,
        label: `${item.code} ${item.name}`,
      })),
    );
    return [
      { code: 'NEW-000', label: 'NEW-000 新增内容/无关联区域' },
      { code: 'PAGE-000', label: 'PAGE-000 页面整体/页面状态' },
      ...assetOptions,
    ];
  }, []);

  useEffect(() => {
    const updateScroll = () => setScroll({ x: window.scrollX, y: window.scrollY });
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const loadAnnotations = async () => {
      const local = readLocalAnnotations();
      if (local.length) {
        setAnnotations(local);
        setSyncState(`已读取 ${local.length} 条本地标注`);
      }

      try {
        const response = await fetch('/api/annotations');
        if (!response.ok) return;
        const remote = (await response.json()) as { annotations?: Annotation[] };
        if (Array.isArray(remote.annotations) && remote.annotations.length >= local.length) {
          setAnnotations(remote.annotations);
          setSyncState(remote.annotations.length ? `已读取 ${remote.annotations.length} 条文件标注` : '未标注');
        }
      } catch {
        setSyncState(local.length ? '已读取浏览器标注' : '未标注');
      } finally {
        hasHydratedRef.current = true;
      }
    };

    void loadAnnotations();
  }, []);

  useEffect(() => {
    if (!hasHydratedRef.current) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(annotations));
    const timer = window.setTimeout(() => {
      void syncAnnotations(annotations, setSyncState);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [annotations]);

  useEffect(() => {
    document.body.classList.toggle('annotation-mode', enabled);
    return () => document.body.classList.remove('annotation-mode');
  }, [enabled]);

  useEffect(() => {
    if (!pendingRect && !editing) {
      setSubjectRects([]);
      setSubjectState('选择主体后会高亮页面中对应部分');
      return undefined;
    }

    const updateSubject = () => {
      if (form.code === 'NEW-000') {
        setSubjectRects([]);
        setSubjectState('新增内容将按框选位置和页面状态定位');
        return;
      }
      if (form.code === 'PAGE-000') {
        setSubjectRects([{ x: window.scrollX, y: window.scrollY, width: window.innerWidth, height: window.innerHeight }]);
        setSubjectState('已高亮当前视口，标注会按页面整体状态定位');
        return;
      }

      const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-asset-code]')).filter((node) => {
        const codes = (node.dataset.assetCode || '').split(/\s+/);
        return codes.includes(form.code) && isVisible(node);
      });
      setSubjectRects(targets.map((target) => rectFromElement(target)));
      setSubjectState(targets.length ? `已高亮 ${targets.length} 个关联主体` : '当前页面状态下未显示该主体；标注仍会保存当前位置');
    };

    updateSubject();
    window.addEventListener('scroll', updateSubject, { passive: true });
    window.addEventListener('resize', updateSubject);
    return () => {
      window.removeEventListener('scroll', updateSubject);
      window.removeEventListener('resize', updateSubject);
    };
  }, [form.code, pendingRect, editing]);

  const beginCreate = (rect: AnnotationRect) => {
    const context = collectContext(rect);
    const firstAssetCode = context.target?.assetCode.split(/\s+/).find(Boolean);
    setPendingRect(rect);
    setPendingContext(context);
    setEditing(null);
    setForm(firstAssetCode ? { code: firstAssetCode, intent: 'modify', note: '' } : emptyForm);
  };

  const beginEdit = (annotation: Annotation) => {
    setEditing(annotation);
    setPendingRect(annotation.rect);
    setPendingContext(annotation.context || collectContext(annotation.rect));
    setForm({ code: annotation.code, intent: annotation.intent || 'modify', note: annotation.note });
    setEnabled(false);
  };

  const saveCurrent = () => {
    const rect = pendingRect;
    const note = form.note.trim();
    if (!rect || !note) return;
    const context = collectContext(rect);

    if (editing) {
      setAnnotations((items) =>
        items.map((item) =>
          item.id === editing.id
            ? {
                ...item,
                code: form.code,
                intent: form.intent,
                note,
                rect,
                context,
              }
            : item,
        ),
      );
    } else {
      setAnnotations((items) => [
        ...items,
        {
          id: `ANNO-${Date.now().toString(36)}`,
          code: form.code,
          intent: form.intent,
          note,
          rect,
          context,
          createdAt: new Date().toISOString(),
        },
      ]);
    }

    setPendingRect(null);
    setPendingContext(null);
    setEditing(null);
    setForm(emptyForm);
    setSyncState('正在保存');
  };

  const deleteCurrent = () => {
    if (!editing) return;
    setAnnotations((items) => items.filter((item) => item.id !== editing.id));
    setPendingRect(null);
    setPendingContext(null);
    setEditing(null);
    setForm(emptyForm);
    setSyncState('正在保存');
  };

  const copyJson = async () => {
    const text = JSON.stringify({ version: 2, annotations }, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      setSyncState('已复制标注 JSON');
    } catch {
      setSyncState('复制失败，可下载 JSON');
    }
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify({ version: 2, annotations }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'experience-annotations.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearAnnotations = () => {
    setAnnotations([]);
    setPendingRect(null);
    setPendingContext(null);
    setEditing(null);
    setForm(emptyForm);
    setSyncState('正在保存');
  };

  const handleCodeChange = (code: string) => {
    setForm((value) => ({
      ...value,
      code,
      intent: code === 'NEW-000' ? 'add' : value.intent === 'add' ? 'modify' : value.intent,
    }));
  };

  return (
    <>
      <div className="annotation-dock annotation-ui">
        <button className={enabled ? 'annotation-main is-active' : 'annotation-main'} type="button" onClick={() => setEnabled((value) => !value)}>
          <MessageSquarePlus size={16} />
          {enabled ? '正在标注' : '标注'}
        </button>
        <span>{annotations.length} 条</span>
        <button type="button" onClick={copyJson} aria-label="复制标注">
          <Copy size={15} />
        </button>
        <button type="button" onClick={downloadJson} aria-label="下载标注">
          <Download size={15} />
        </button>
        <button type="button" onClick={clearAnnotations} aria-label="清空标注">
          <Trash2 size={15} />
        </button>
      </div>

      <div className={enabled ? 'annotation-hint annotation-ui active' : 'annotation-hint annotation-ui'}>
        拖拽框选要修改的位置
        <span>{syncState}</span>
      </div>

      {enabled && (
        <div
          className="annotation-capture"
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            const start = { x: event.clientX + window.scrollX, y: event.clientY + window.scrollY };
            dragStartRef.current = start;
            setDraft({ x: start.x, y: start.y, width: 0, height: 0 });
            event.currentTarget.setPointerCapture(event.pointerId);
            event.preventDefault();
          }}
          onPointerMove={(event) => {
            const start = dragStartRef.current;
            if (!start) return;
            setDraft(normalizeRect(start, { x: event.clientX + window.scrollX, y: event.clientY + window.scrollY }));
          }}
          onPointerUp={(event) => {
            const start = dragStartRef.current;
            if (!start) return;
            const rect = normalizeRect(start, { x: event.clientX + window.scrollX, y: event.clientY + window.scrollY });
            dragStartRef.current = null;
            setDraft(null);
            beginCreate(normalizeSmallRect(rect));
          }}
        />
      )}

      {subjectRects.map((rect, index) => (
        <div className="annotation-subject-highlight annotation-ui" style={toViewportStyle(rect, scroll)} key={`${form.code}-${index}`}>
          <span>{form.code}</span>
        </div>
      ))}

      {(draft || pendingRect) && (
        <div
          className={pendingRect ? 'annotation-rect is-pending' : 'annotation-rect'}
          style={toViewportStyle((pendingRect || draft)!, scroll)}
        />
      )}

      {annotations.map((annotation, index) => (
        <button
          className="annotation-marker annotation-ui"
          type="button"
          key={annotation.id}
          style={toViewportStyle(annotation.rect, scroll)}
          onClick={() => beginEdit(annotation)}
          title={annotation.note}
        >
          <span>{index + 1}</span>
          <strong>{annotation.code}</strong>
        </button>
      ))}

      {(pendingRect || editing) && (
        <div className="annotation-form annotation-ui" role="dialog" aria-modal="true" aria-label="编辑页面标注">
          <button className="annotation-close" type="button" onClick={() => {
            setPendingRect(null);
            setPendingContext(null);
            setEditing(null);
          }}>
            <X size={16} />
          </button>
          <p>{editing ? '编辑标注' : '新增标注'}</p>
          <label>
            关联主体
            <select value={form.code} onChange={(event) => handleCodeChange(event.target.value)}>
              {codeOptions.map((option) => (
                <option value={option.code} key={option.code}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <div className="annotation-meta">{subjectState}</div>
          <label>
            操作类型
            <select value={form.intent} onChange={(event) => setForm((value) => ({ ...value, intent: event.target.value as AnnotationIntent }))}>
              {(Object.keys(intentLabels) as AnnotationIntent[]).map((intent) => (
                <option value={intent} key={intent}>
                  {intentLabels[intent]}
                </option>
              ))}
            </select>
          </label>
          <label>
            修改说明
            <textarea
              value={form.note}
              onChange={(event) => setForm((value) => ({ ...value, note: event.target.value }))}
              placeholder="例如：这里新增一张产品图；或把关联主体改成……"
            />
          </label>
          {pendingContext && <ContextSummary context={pendingContext} />}
          <div className="annotation-actions">
            {editing && (
              <button type="button" className="annotation-danger" onClick={deleteCurrent}>
                <Trash2 size={15} />
                删除
              </button>
            )}
            <button type="button" onClick={saveCurrent} disabled={!form.note.trim()}>
              {editing ? <Pencil size={15} /> : <Check size={15} />}
              保存
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function ContextSummary({ context }: { context: AnnotationContext }) {
  return (
    <div className="annotation-context">
      <span>定位信息</span>
      <p>视口：{Math.round(context.centerViewport.x)}, {Math.round(context.centerViewport.y)} / 滚动：{Math.round(context.scroll.y)}</p>
      <p>命中：{context.target?.selector || '无明确元素'}</p>
      <p>区块：{context.section?.selector || '无明确区块'}</p>
    </div>
  );
}

function readLocalAnnotations() {
  try {
    const value = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('experience-change-annotations-v1');
    if (!value) return [];
    const parsed = JSON.parse(value) as Annotation[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function syncAnnotations(annotations: Annotation[], setSyncState: (value: string) => void) {
  try {
    const response = await fetch('/api/annotations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ annotations }),
    });
    setSyncState(response.ok ? `已保存 ${annotations.length} 条到文件` : '浏览器已保存，文件同步失败');
  } catch {
    setSyncState('浏览器已保存，文件同步失败');
  }
}

function normalizeRect(start: { x: number; y: number }, end: { x: number; y: number }): AnnotationRect {
  const x = Math.min(start.x, end.x);
  const y = Math.min(start.y, end.y);
  return {
    x,
    y,
    width: Math.abs(end.x - start.x),
    height: Math.abs(end.y - start.y),
  };
}

function normalizeSmallRect(rect: AnnotationRect): AnnotationRect {
  if (rect.width >= 14 && rect.height >= 14) return rect;
  return {
    x: rect.x - 90,
    y: rect.y - 60,
    width: 180,
    height: 120,
  };
}

function toViewportStyle(rect: AnnotationRect, scroll: { x: number; y: number }) {
  return {
    left: `${rect.x - scroll.x}px`,
    top: `${rect.y - scroll.y}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  };
}

function rectFromElement(element: HTMLElement): AnnotationRect {
  const rect = element.getBoundingClientRect();
  return {
    x: rect.left + window.scrollX,
    y: rect.top + window.scrollY,
    width: rect.width,
    height: rect.height,
  };
}

function collectContext(rect: AnnotationRect): AnnotationContext {
  const centerDocument = {
    x: rect.x + rect.width / 2,
    y: rect.y + rect.height / 2,
  };
  const centerViewport = {
    x: centerDocument.x - window.scrollX,
    y: centerDocument.y - window.scrollY,
  };
  const target = findTargetAt(centerViewport.x, centerViewport.y);
  const section = target?.closest('section, header, footer, main') || null;
  const documentWidth = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  const documentHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);

  return {
    url: window.location.href,
    title: document.title,
    createdFromViewport: { width: window.innerWidth, height: window.innerHeight },
    scroll: { x: window.scrollX, y: window.scrollY },
    documentSize: { width: documentWidth, height: documentHeight },
    rectDocument: rect,
    rectViewport: {
      x: rect.x - window.scrollX,
      y: rect.y - window.scrollY,
      width: rect.width,
      height: rect.height,
    },
    rectPercent: {
      x: documentWidth ? rect.x / documentWidth : 0,
      y: documentHeight ? rect.y / documentHeight : 0,
      width: documentWidth ? rect.width / documentWidth : 0,
      height: documentHeight ? rect.height / documentHeight : 0,
    },
    centerViewport,
    centerDocument,
    target: target ? snapshotElement(target) : null,
    section: section instanceof HTMLElement ? snapshotElement(section) : null,
  };
}

function findTargetAt(x: number, y: number) {
  const safeX = Math.min(Math.max(x, 0), window.innerWidth - 1);
  const safeY = Math.min(Math.max(y, 0), window.innerHeight - 1);
  const stack = document.elementsFromPoint(safeX, safeY);
  return stack.find((element) => {
    if (!(element instanceof HTMLElement)) return false;
    if (element.closest('.annotation-ui') || element.classList.contains('annotation-capture')) return false;
    return element !== document.body && element !== document.documentElement;
  }) as HTMLElement | undefined;
}

function snapshotElement(element: HTMLElement): ElementSnapshot {
  const assetNode = element.closest<HTMLElement>('[data-asset-code]');
  return {
    selector: selectorFor(element),
    tagName: element.tagName.toLowerCase(),
    id: element.id || '',
    className: String(element.className || ''),
    text: (element.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120),
    assetCode: assetNode?.dataset.assetCode || '',
  };
}

function selectorFor(element: HTMLElement) {
  if (element.id) return `#${element.id}`;
  if (element.dataset.assetCode) return `[data-asset-code="${element.dataset.assetCode}"]`;
  const className = String(element.className || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .join('.');
  if (className) return `${element.tagName.toLowerCase()}.${className}`;
  return element.tagName.toLowerCase();
}

function isVisible(element: HTMLElement) {
  const style = getComputedStyle(element);
  const rect = element.getBoundingClientRect();
  return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0.01 && rect.width > 0 && rect.height > 0;
}
