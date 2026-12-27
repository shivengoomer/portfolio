"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ReactFlow, BaseEdge, EdgeLabelRenderer, getBezierPath, getSmoothStepPath, Background, BackgroundVariant, Handle, MarkerType, Position, useNodesState, type Edge, type EdgeProps, type Node, type NodeProps, type ReactFlowInstance } from "@xyflow/react";
import dagre from "dagre";
import { useReducedMotion } from "framer-motion";
import { Cpu, Database, FileSearch, GitBranch, Layers, Maximize2, Minimize2, Pause, Play, RotateCcw, Send, ShieldCheck, Workflow, X, ZoomIn, ZoomOut, CreditCard, Sparkles, Wifi, Globe, Code2, Terminal, BarChart3, ImageIcon, ScanFace, Brain, CheckCircle2 } from "lucide-react";
import { SiNextdotjs, SiFastapi, SiRedis, SiMongodb, SiExpress, SiTradingview, SiNumpy, SiPytest, SiClerk, SiWhatsapp, SiStripe, SiSupabase, SiReact, SiNodedotjs, SiPostgresql, SiDocker, SiGoogledrive, SiWebrtc, SiSqlite, SiJavascript, SiYoutube, SiSocketdotio, SiGooglegemini, SiUpstash, SiSharp, SiResend, SiN8N, SiPython, SiTypescript } from "react-icons/si";
import { type ArchEdge, type ArchNode } from "@/config/case-study-data";
import "@xyflow/react/dist/style.css";

const BRAND_COLORS = new Map<typeof SiNextdotjs | typeof Cpu, string>([
  [SiNextdotjs, "var(--text)"], [SiReact, "#22A9CE"], [SiNodedotjs, "#5FA04E"],
  [SiStripe, "#635BFF"], [SiSupabase, "#3ECF8E"], [SiUpstash, "#00A67E"],
  [SiSharp, "#74A52C"], [SiResend, "var(--text)"], [SiRedis, "#DC382D"],
  [SiPostgresql, "#527DBA"], [SiMongodb, "#47A248"], [SiFastapi, "#009688"],
  [SiN8N, "#EA4B71"], [SiDocker, "#2496ED"], [SiPython, "#3776AB"],
  [SiTypescript, "#3178C6"], [SiJavascript, "#D2A000"],
  [SiWhatsapp, "#25A963"], [SiGooglegemini, "#5C79F7"],
  [SiSqlite, "#0F80CC"], [SiExpress, "var(--text)"], [SiSocketdotio, "var(--text)"],
  [SiWebrtc, "#4979BF"], [SiGoogledrive, "#188038"], [SiYoutube, "#FF0033"],
  [SiTradingview, "#2962FF"], [SiNumpy, "#4D77CF"], [SiPytest, "#009FE3"],
  [SiClerk, "#6C47FF"],
]);

function TechIcon({ node }: { node: ArchNode }) {
  const key = `${node.iconKey || node.id} ${node.tech}`.toLowerCase();
  const Icon = key.includes("node.js") || key.includes("nodejs") ? SiNodedotjs
    : key.includes("next") ? SiNextdotjs
    : key.includes("fastapi") ? SiFastapi
    : key.includes("supabase") ? SiSupabase
    : key.includes("stripe") ? SiStripe
    : key.includes("upstash") ? SiUpstash
    : key.includes("sharp") ? SiSharp
    : key.includes("resend") ? SiResend
    : key.includes("redis") || key.includes("bullmq") ? SiRedis
    : key.includes("mongodb") ? SiMongodb
    : key.includes("postgres") ? SiPostgresql
    : key.includes("sqlite") ? SiSqlite
    : key.includes("express") ? SiExpress
    : key.includes("socket.io") || key.includes("socketdotio") ? SiSocketdotio
    : key.includes("webrtc") ? SiWebrtc
    : key.includes("docker") ? SiDocker
    : key.includes("google drive") || key.includes("drive") ? SiGoogledrive
    : key.includes("youtube") ? SiYoutube
    : key.includes("gemini") ? SiGooglegemini
    : key.includes("trading") ? SiTradingview
    : key.includes("numpy") || key.includes("quant") ? SiNumpy
    : key.includes("pytest") ? SiPytest
    : key.includes("clerk") ? SiClerk
    : key.includes("whatsapp") || key.includes("baileys") ? SiWhatsapp
    : key.includes("react") ? SiReact
    : key.includes("typescript") ? SiTypescript
    : key.includes("javascript") ? SiJavascript
    : key.includes("jwt") || key.includes("shield") || key.includes("authentication") ? ShieldCheck
    : key.includes("n8n") ? SiN8N
    : key.includes("workflow") ? Workflow
    : key.includes("websocket") ? Wifi
    : key.includes("terminal") || key.includes("shell") ? Terminal
    : key.includes("chart") ? BarChart3
    : key.includes("deepfake") || key.includes("vision") ? ScanFace
    : key.includes("code") ? Code2
    : key.includes("image") ? ImageIcon
    : key.includes("globe") ? Globe
    : key.includes("file") || key.includes("search") || key.includes("nlp") ? FileSearch
    : key.includes("send") || key.includes("email") || key.includes("resend") ? Send
    : key.includes("brain") ? Brain
    : key.includes("check") ? CheckCircle2
    : key.includes("credit") ? CreditCard
    : key.includes("llm") || key.includes("groq") ? Sparkles
    : key.includes("layer") || key.includes("worker") || key.includes("canvas") ? Layers
    : key.includes("router") ? GitBranch
    : key.includes("database") || key.includes("storage") ? Database
    : key.includes("python") ? SiPython
    : Cpu;
  const brandColor = BRAND_COLORS.get(Icon);
  return (
    <span
      aria-hidden="true"
      className="architecture-node-icon"
      data-brand={Boolean(brandColor)}
      style={{ "--icon-color": brandColor || node.color || "var(--accent)" } as CSSProperties}
    >
      <Icon />
    </span>
  );
}

type ClayData = { node: ArchNode; vertical: boolean; dimmed: boolean; focused: boolean; onInspect?: (id: string) => void };
type ClayNode = Node<ClayData, "clay">;
const NODE_WIDTH = 208;
const NODE_HEIGHT = 196;

function ClayArchitectureNode({ data }: NodeProps<ClayNode>) {
  return <div role="button" tabIndex={0} aria-label={`Inspect ${data.node.label}`} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.stopPropagation(); data.onInspect?.(data.node.id); } }} className="architecture-clay-node" data-vertical={data.vertical} data-dimmed={data.dimmed} data-focused={data.focused} style={{ width: NODE_WIDTH, height: NODE_HEIGHT, "--node-tone": data.node.color || "#F25C2A" } as CSSProperties}>
    <Handle id="flow-in" type="target" position={data.vertical ? Position.Top : Position.Left} isConnectable={false} />
    <Handle id="return-in" type="target" position={data.vertical ? Position.Right : Position.Bottom} isConnectable={false} className="architecture-return-handle" />
    <Handle id="return-out" type="source" position={data.vertical ? Position.Right : Position.Bottom} isConnectable={false} className="architecture-return-handle" />
    <TechIcon node={data.node} />
    <span className="architecture-node-category">{data.node.category || "Component"}</span>
    <div className="architecture-node-label" title={data.node.label}>{data.node.label}</div>
    <p className="architecture-node-tech" title={data.node.tech}>{data.node.tech}</p>
    <Handle id="flow-out" type="source" position={data.vertical ? Position.Bottom : Position.Right} isConnectable={false} />
  </div>;
}
const nodeTypes = { clay: ClayArchitectureNode };

type PulseEdgeData = { color: string; flowing: boolean; returning: boolean; index: number; muted: boolean; focused: boolean };
type PulseFlowEdge = Edge<PulseEdgeData, "pulse">;

function ArchitecturePulseEdge({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, label, markerEnd, data }: EdgeProps<PulseFlowEdge>) {
  const [path, labelX, labelY] = data?.returning
    ? getBezierPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, curvature: 0.4 })
    : getSmoothStepPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, borderRadius: 20, offset: 36 });
  const color = data?.color || "#F25C2A";
  const opacity = data?.muted ? 0.18 : 1;
  const caption = typeof label === "string" && label.length > 26 ? label.slice(0, 24) + "…" : label;
  return <>
    <g style={{ "--edge-tone": color, opacity } as CSSProperties}>
      <BaseEdge id={id} path={path} markerEnd={markerEnd} interactionWidth={20} className="architecture-flow-track" style={{ stroke: color, strokeWidth: data?.focused ? 2.6 : 1.8 }} />
      {data?.flowing && !data.muted && <g className="architecture-flow-particles" aria-hidden="true" pointerEvents="none">
        {[0, 1].map((packet) => <g key={packet}>
          <circle r="9" fill={color} opacity="0.16" /><circle r="5" fill={color} opacity="0.4" /><circle r="2.8" fill={color} stroke="var(--surface)" strokeWidth="1" />
          <animateMotion path={path} dur={`${3.1 + data.index % 3 * 0.3}s`} begin={`${-packet * 1.55 - data.index * 0.31}s`} repeatCount="indefinite" calcMode="paced" />
        </g>)}
      </g>}
    </g>
    {caption && <EdgeLabelRenderer><div className="architecture-flow-label" style={{ "--edge-tone": color, opacity, transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` } as CSSProperties}>{caption}</div></EdgeLabelRenderer>}
  </>;
}
const edgeTypes = { pulse: ArchitecturePulseEdge };


function layoutGraph(nodes: ArchNode[], edges: ArchEdge[], vertical: boolean): ClayNode[] {
  const graph = new dagre.graphlib.Graph();
  graph.setGraph({ rankdir: vertical ? "TB" : "LR", nodesep: vertical ? 48 : 80, ranksep: vertical ? 100 : 184, marginx: 30, marginy: 30 });
  graph.setDefaultEdgeLabel(() => ({}));
  nodes.forEach((node) => graph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT }));
  const ids = new Set(nodes.map((node) => node.id));
  edges.forEach((edge) => { if (ids.has(edge.from) && ids.has(edge.to)) graph.setEdge(edge.from, edge.to); });
  dagre.layout(graph);
  return nodes.map((node) => {
    const position = graph.node(node.id);
    return { id: node.id, type: "clay", position: { x: position.x - NODE_WIDTH / 2, y: position.y - NODE_HEIGHT / 2 }, data: { node, vertical, dimmed: false, focused: false }, ariaLabel: `Inspect ${node.label}`, width: NODE_WIDTH, height: NODE_HEIGHT };
  });
}

export default function InteractiveArchitecture({ nodes, edges, embedded = false, sectionId = "architecture" }: { nodes: ArchNode[]; edges: ArchEdge[]; embedded?: boolean; sectionId?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [vertical, setVertical] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeIdRef = useRef<string | null>(null);
  activeIdRef.current = activeId;
  const [flowing, setFlowing] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [instance, setInstance] = useState<ReactFlowInstance<ClayNode> | null>(null);
  const layout = useMemo(() => layoutGraph(nodes, edges, vertical), [nodes, edges, vertical]);
  const [flowNodes, setFlowNodes, onNodesChange] = useNodesState<ClayNode>(layout);
  const activeNode = nodes.find((node) => node.id === activeId);
  const connected = useMemo(() => {
    if (!activeId) return null;
    const ids = new Set([activeId]);
    edges.forEach((edge) => { if (edge.from === activeId || edge.to === activeId) { ids.add(edge.from); ids.add(edge.to); } });
    return ids;
  }, [activeId, edges]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setVertical(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const frameGraph = useCallback((duration = 300) => {
    if (!instance) return;
    if (vertical && layout[0]) {
      const first = layout.find((node) => node.id === activeIdRef.current) || layout[0];
      const width = containerRef.current?.clientWidth || 320;
      const zoom = Math.min(0.8, (width - 32) / NODE_WIDTH);
      void instance.setViewport({ x: width / 2 - (first.position.x + NODE_WIDTH / 2) * zoom, y: 35 - first.position.y * zoom, zoom }, { duration: reducedMotion ? 0 : duration });
    } else void instance.fitView({ padding: 0.15, duration: reducedMotion ? 0 : duration, maxZoom: 1 });
  }, [instance, vertical, layout, reducedMotion]);

  useEffect(() => {
    setFlowNodes(layout);
    const frame = requestAnimationFrame(() => frameGraph(0));
    return () => cancelAnimationFrame(frame);
  }, [layout, setFlowNodes, frameGraph]);

  useEffect(() => {
    if (!fullscreen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => containerRef.current?.querySelector<HTMLButtonElement>("button")?.focus());
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.stopPropagation(); setFullscreen(false); }
      if (event.key !== "Tab") return;
      const controls = Array.from(containerRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), select, [tabindex="0"]') || []).filter((item) => item.offsetParent !== null);
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", close);
    return () => { cancelAnimationFrame(focusFrame); document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", close); if (previousFocus?.isConnected) previousFocus.focus(); else containerRef.current?.querySelector<HTMLButtonElement>('button[aria-label="Open fullscreen"]')?.focus(); };
  }, [fullscreen]);

  const displayNodes = flowNodes.map((node) => ({ ...node, data: { ...node.data, dimmed: !!connected && !connected.has(node.id), focused: activeId === node.id, onInspect: inspect } }));
  const displayEdges: PulseFlowEdge[] = useMemo(() => {
    const ids = new Set(nodes.map((node) => node.id));
    return edges.filter((edge) => ids.has(edge.from) && ids.has(edge.to)).map((edge, index) => {
      const focused = !!activeId && (edge.from === activeId || edge.to === activeId);
      const from = flowNodes.find((node) => node.id === edge.from);
      const to = flowNodes.find((node) => node.id === edge.to);
      const returning = !!from && !!to && (vertical ? to.position.y < from.position.y : to.position.x < from.position.x);
      const color = nodes.find((node) => node.id === edge.from)?.color || "#F25C2A";
      return { id: `${edge.from}-${edge.to}-${index}`, source: edge.from, target: edge.to, sourceHandle: returning ? "return-out" : "flow-out", targetHandle: returning ? "return-in" : "flow-in", type: "pulse", label: edge.label || edge.protocol, data: { color, flowing: flowing && !reducedMotion, returning, index, muted: !!activeId && !focused, focused }, markerEnd: { type: MarkerType.ArrowClosed, color, width: 16, height: 16 } };
    });
  }, [nodes, edges, activeId, flowing, reducedMotion, flowNodes, vertical]);

  function inspect(id: string) {
    setActiveId(id);
    const node = flowNodes.find((item) => item.id === id);
    if (vertical && node) void instance?.setCenter(node.position.x + NODE_WIDTH / 2, node.position.y + NODE_HEIGHT / 2, { zoom: Math.min(0.8, ((containerRef.current?.clientWidth || 320) - 32) / NODE_WIDTH), duration: reducedMotion ? 0 : 300 });
  }

  function toggleFullscreen() { setFullscreen((value) => !value); }

  const inspector = activeNode && <aside className="architecture-inspector" aria-label={`${activeNode.label} details`} aria-live="polite">
        <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-accent">{activeNode.category || "Component"}</p><h3 className="mt-2 text-2xl text-text">{activeNode.label}</h3><p className="mt-1 text-sm text-text-muted">{activeNode.tech}</p></div><button type="button" onClick={() => setActiveId(null)} className="architecture-inspector-close" aria-label="Close component details"><X className="h-4 w-4" /></button></div>
        <p className="mt-5 text-base leading-relaxed text-text">{activeNode.role || activeNode.detail}</p>{activeNode.role && <p className="mt-3 text-sm leading-relaxed text-text-muted">{activeNode.detail}</p>}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">{[{ title: "Inputs", items: activeNode.inputs }, { title: "Outputs", items: activeNode.outputs }].map(({ title, items }) => items?.length ? <div key={title}><h4 className="mb-2 text-sm font-semibold text-text">{title}</h4><ul className="flex flex-wrap gap-2">{items.map((item) => <li key={item} className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text-muted">{item}</li>)}</ul></div> : null)}</div>
        <div className="mt-6 border-t border-border pt-4"><h4 className="mb-3 text-sm font-semibold text-text">Connected services</h4><ul className="grid gap-2">{edges.filter((edge) => edge.from === activeId || edge.to === activeId).map((edge, i) => <li key={i} className="text-sm leading-relaxed text-text-muted"><span className="font-medium text-text">{nodes.find((node) => node.id === edge.from)?.label} → {nodes.find((node) => node.id === edge.to)?.label}</span>{(edge.label || edge.protocol) && <span> · {edge.label || edge.protocol}</span>}{edge.payload && <span className="block">{edge.payload}</span>}</li>)}</ul></div>
      </aside>;

  const canvas = <div ref={containerRef} className="architecture-clay-canvas" data-fullscreen={fullscreen} data-flowing={flowing && !reducedMotion} role={fullscreen ? "dialog" : undefined} aria-modal={fullscreen || undefined} aria-label={fullscreen ? "Expanded architecture diagram" : undefined}>
        <div className="architecture-toolbar"><span className="hidden text-sm text-text-muted sm:block">{nodes.length} components · {displayEdges.length} connections</span><div className="architecture-controls">
          <button type="button" onClick={() => setFlowing((value) => !value)} aria-label={flowing ? "Pause connection animation" : "Play connection animation"} aria-pressed={flowing} disabled={!!reducedMotion}>{flowing ? <Pause /> : <Play />}</button>
          <button type="button" onClick={() => instance?.zoomIn({ duration: reducedMotion ? 0 : 200 })} aria-label="Zoom in"><ZoomIn /></button>
          <button type="button" onClick={() => instance?.zoomOut({ duration: reducedMotion ? 0 : 200 })} aria-label="Zoom out"><ZoomOut /></button>
          <button type="button" onClick={() => { activeIdRef.current = null; setActiveId(null); setFlowNodes(layout); frameGraph(); }} aria-label="Reset architecture view"><RotateCcw /></button>
          <button type="button" onClick={toggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "Open fullscreen"}>{fullscreen ? <Minimize2 /> : <Maximize2 />}</button>
        </div></div>
        <div className="architecture-component-picker"><label htmlFor="architecture-component">Inspect a component</label><select id="architecture-component" value={activeId || ""} onChange={(event) => event.target.value ? inspect(event.target.value) : setActiveId(null)}><option value="">Choose a component</option>{nodes.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}</select></div>
        <div className="architecture-flow-stage">
          <ReactFlow<ClayNode> nodes={displayNodes} edges={displayEdges} nodeTypes={nodeTypes} edgeTypes={edgeTypes} onNodesChange={onNodesChange} onInit={setInstance} onNodeClick={(_, node) => inspect(node.id)} nodesFocusable={false} onPaneClick={() => setActiveId(null)} nodesConnectable={false} edgesReconnectable={false} nodesDraggable={!vertical} minZoom={0.2} maxZoom={1.8} zoomOnScroll={false} panOnScroll={false} preventScrolling={false} fitView fitViewOptions={{ padding: 0.15, maxZoom: 1 }} proOptions={{ hideAttribution: true }} aria-label="Interactive system architecture diagram">
            <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="var(--border)" />
          </ReactFlow>
        </div>
        <div className="architecture-canvas-hint">{vertical ? "Drag to explore · Pinch to zoom · Tap a component" : "Drag components or canvas · Use controls to zoom · Select to inspect"}</div>
        {fullscreen && inspector}
      </div>;

  if (!nodes.length) return null;
  return <section id={sectionId} aria-label="System architecture" className={embedded ? "" : "py-16 sm:py-24"}>
    <div className={embedded ? "" : "site-gutter mx-auto w-full"}>
      {!embedded && <header className="mb-7 max-w-2xl"><p className="mb-3 flex items-center gap-2 text-sm font-semibold text-accent"><Workflow className="h-4 w-4" aria-hidden="true" /> System architecture</p><h2 className="text-3xl leading-tight text-text sm:text-4xl">How the pieces connect.</h2><p className="mt-3 text-base leading-relaxed text-text-muted">Select a component to inspect its role, inputs, outputs, and connected services.</p></header>}
      {fullscreen ? createPortal(canvas, document.body) : canvas}
      {!fullscreen && inspector}
    </div>
  </section>;
}
