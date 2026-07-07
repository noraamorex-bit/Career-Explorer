import { FIELDS } from "./fields";
import { getCareersByField } from "./careers";
import type { Career, Field, FieldId } from "./types";

export interface FieldNode {
  field: Field;
  x: number;
  y: number;
  careers: CareerNode[];
}

export interface CareerNode {
  career: Career;
  x: number;
  y: number;
}

export interface Edge {
  from: FieldId;
  to: FieldId;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface UniverseLayout {
  fields: FieldNode[];
  edges: Edge[];
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
}

/**
 * Deterministic phyllotaxis (sunflower) layout — organic, evenly spread and
 * stable between renders. Careers orbit their parent field.
 */
export function buildUniverse(): UniverseLayout {
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  const FIELD_SPACING = 165;
  const CAREER_ORBIT = 96;

  const fieldNodes: FieldNode[] = FIELDS.map((field, i) => {
    const radius = FIELD_SPACING * Math.sqrt(i + 0.6);
    const angle = i * GOLDEN;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    const careers = getCareersByField(field.id);
    const careerNodes: CareerNode[] = careers.map((career, j) => {
      const spread = careers.length > 1 ? (j / careers.length) * Math.PI * 2 : 0;
      // Orient the orbit away from the centre so labels don't overlap the core.
      const base = Math.atan2(y, x);
      const ca = base + spread - Math.PI / 2;
      return {
        career,
        x: x + Math.cos(ca) * CAREER_ORBIT,
        y: y + Math.sin(ca) * CAREER_ORBIT,
      };
    });

    return { field, x, y, careers: careerNodes };
  });

  const posMap = new Map<FieldId, { x: number; y: number }>();
  fieldNodes.forEach((n) => posMap.set(n.field.id, { x: n.x, y: n.y }));

  const seen = new Set<string>();
  const edges: Edge[] = [];
  for (const node of fieldNodes) {
    for (const relId of node.field.related) {
      const key = [node.field.id, relId].sort().join("-");
      if (seen.has(key)) continue;
      seen.add(key);
      const to = posMap.get(relId);
      if (!to) continue;
      edges.push({
        from: node.field.id,
        to: relId,
        x1: node.x,
        y1: node.y,
        x2: to.x,
        y2: to.y,
      });
    }
  }

  const xs = fieldNodes.flatMap((n) => [n.x, ...n.careers.map((c) => c.x)]);
  const ys = fieldNodes.flatMap((n) => [n.y, ...n.careers.map((c) => c.y)]);
  const pad = 140;
  const bounds = {
    minX: Math.min(...xs) - pad,
    minY: Math.min(...ys) - pad,
    maxX: Math.max(...xs) + pad,
    maxY: Math.max(...ys) + pad,
  };

  return { fields: fieldNodes, edges, bounds };
}
