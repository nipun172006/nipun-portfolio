import type { Accent, ArchitectureNode } from "../data/projects";

type ArchitectureDiagramProps = {
  project: string;
  nodes: ArchitectureNode[];
  accent: Accent;
  caption: string;
};

export function ArchitectureDiagram({ project, nodes, accent, caption }: ArchitectureDiagramProps) {
  return (
    <figure className={`architecture-figure architecture-${accent}`}>
      <div className="architecture-label">
        <span>Architecture illustration</span>
        <span>{project}</span>
      </div>
      <div className="architecture-flow" role="img" aria-label={`${project} architecture: ${nodes.map((node) => `${node.label}, ${node.detail}`).join("; ")}`}>
        {nodes.map((node, index) => (
          <div className="architecture-step" key={node.label}>
            <span className="architecture-order">{String(index + 1).padStart(2, "0")}</span>
            <strong>{node.label}</strong>
            <small>{node.detail}</small>
            {index < nodes.length - 1 && <i className="architecture-connector" aria-hidden="true" />}
          </div>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

