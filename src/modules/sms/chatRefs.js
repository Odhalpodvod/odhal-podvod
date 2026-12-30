export function resolveBubble(bubble, scenario, field = "messages") {
  const node = scenario.nodes[bubble.node];
  if (!node) return null;

  if (bubble.kind === "line") {
    const line = node[field][bubble.i];
    return typeof line === "string"
      ? { id: bubble.id, time: bubble.time, from: "them", text: line }
      : { ...line, id: bubble.id, time: bubble.time };
  }

  if (bubble.kind === "reply" || bubble.kind === "action") {
    const choice = node.choices[bubble.choice];
    return {
      id: bubble.id,
      time: bubble.time,
      from: bubble.kind === "reply" ? "me" : "action",
      text: choice[bubble.kind]
    };
  }

  return { id: bubble.id, time: bubble.time, from: "outcome", text: node.chatNote, verdict: node.verdict };
}
