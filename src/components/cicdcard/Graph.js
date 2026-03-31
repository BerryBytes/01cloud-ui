import React, { useState, useEffect } from 'react';
import ELK from 'elkjs/lib/elk.bundled';

import { ArrowRightMarker } from '@carbon/charts-react/diagrams/Marker';

import Edge from './Edge';
import Node from './Node';

export default function Graph({
  direction = 'RIGHT',
  id,
  nodes,
  edges
}) {
  const elk = new ELK({
    defaultLayoutOptions: {
      'elk.algorithm': 'layered',
      'elk.direction': direction,
      'elk.edgeRouting': 'ORTHOGONAL',
      'elk.layered.mergeEdges': true, // avoid multiple input ports / output ports per node
      separateConnectedComponents: false,
      'spacing.nodeNode': 20,
      'spacing.nodeNodeBetweenLayers': 50
    }
  });

  const [positions, setPositions] = useState(null);

  const graph = {
    id,
    children: nodes,
    edges
  };

  useEffect(() => {
    elk
      .layout(graph)
      .then((g) => setPositions(g))
      .catch(console.error);
  }, [direction]);

  if (!positions) return null;

  const {
    children: graphNodes,
    edges: graphEdges,
    height: graphHeight,
    width: graphWidth
  } = positions;

  return (
    <div className="tkn--pipeline-graph">
      <svg style={{ height: graphHeight, width: graphWidth }}>
        <defs>
          <ArrowRightMarker id="arrowRight" />
        </defs>
        {
          graphEdges.map((edge, i) => {
          return <Edge direction={direction} key={`edge_${i}`} edge={edge} />;
          })
        }
        {
          graphNodes.map((node, i) => {
            return (
              <Node
                key={`node_${i}`}
                node={node}
              />
            );
          })
        }
      </svg>
    </div>
  );
}