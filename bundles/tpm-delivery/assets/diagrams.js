(function (global) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const palette = { ink: '#0b192c', teal: '#005e60', rust: '#aa3909', muted: '#535e66', paper: '#fffefb', selected: '#eaf6f2', line: '#c8c9c8' };
  const font = '"DM Sans", Arial, sans-serif';

  function html(tag, styles, value) {
    const node = document.createElement(tag);
    Object.assign(node.style, styles || {});
    if (value !== undefined) node.textContent = String(value == null ? '' : value);
    return node;
  }
  function svg(tag, attrs, value) {
    const node = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(key => node.setAttribute(key, String(attrs[key])));
    if (value !== undefined) node.textContent = String(value == null ? '' : value);
    return node;
  }
  function text(value) { return String(value == null ? '' : value); }
  function wrap(value, limit) {
    const words = text(value).split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach(word => {
      while (word.length > limit) {
        if (line) { lines.push(line); line = ''; }
        lines.push(word.slice(0, limit));
        word = word.slice(limit);
      }
      if (line && line.length + word.length + 1 > limit) { lines.push(line); line = ''; }
      line += (line ? ' ' : '') + word;
    });
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  }
  function label(layer, value, x, y, width, color, inLane = false) {
    const lines = wrap(value, Math.max(12, Math.floor(width / 6.8)));
    if (inLane && lines.length > 2) {
      lines.length = 2;
      lines[1] = lines[1].slice(0, -1) + '…';
    }
    const group = svg('g', { 'pointer-events': inLane ? 'auto' : 'none' });
    const height = lines.length * 16 + 8;
    group.appendChild(svg('rect', { x: x - width / 2, y: y - height / 2, width, height, rx: 4, fill: palette.paper, opacity: '.97' }));
    const words = svg('text', { x, y: y - (lines.length - 1) * 8 + 4, fill: color || palette.ink, 'font-family': font, 'font-size': 12, 'font-weight': 650, 'text-anchor': 'middle' });
    lines.forEach((line, index) => words.appendChild(svg('tspan', { x, dy: index ? 16 : 0 }, line)));
    group.appendChild(words);
    group.appendChild(svg('title', {}, value));
    layer.appendChild(group);
  }
  function arrow(layer, points, color, dashed) {
    const path = svg('path', { d: points, fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    if (dashed) path.setAttribute('stroke-dasharray', '6 5');
    layer.appendChild(path);
  }
  function head(layer, x, y, direction, color) {
    const dx = Math.cos(direction), dy = Math.sin(direction);
    const a = [x - dx * 9 - dy * 5, y - dy * 9 + dx * 5];
    const b = [x - dx * 9 + dy * 5, y - dy * 9 - dx * 5];
    layer.appendChild(svg('path', { d: 'M' + a.join(',') + ' L' + x + ',' + y + ' L' + b.join(','), fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linecap': 'round' }));
  }
  function surface(host, width, height, zoom) {
    const outer = html('div', { position: 'relative', width: width * zoom + 'px', height: height * zoom + 'px', minHeight: '390px', color: palette.ink, fontFamily: font });
    outer.style.overflow = 'hidden';
    const inner = html('div', { position: 'relative', width: width + 'px', height: height + 'px', transform: 'scale(' + zoom + ')', transformOrigin: 'top left', background: palette.paper });
    const drawing = svg('svg', { width, height, viewBox: '0 0 ' + width + ' ' + height, 'aria-hidden': 'true' });
    Object.assign(drawing.style, { position: 'absolute', left: '0', top: '0', overflow: 'visible' });
    inner.appendChild(drawing);
    outer.appendChild(inner);
    host.appendChild(outer);
    return { inner, drawing };
  }
  function serviceCard(service, x, y, width, height, selected, owners, callback) {
    const card = html(callback ? 'button' : 'div', { position: 'absolute', left: x + 'px', top: y + 'px', width: width + 'px', height: height + 'px', boxSizing: 'border-box', padding: '10px 13px', border: '1.5px solid ' + (selected ? palette.teal : palette.ink), borderRadius: '10px', background: selected ? palette.selected : '#ffffff', color: palette.ink, textAlign: 'left', fontFamily: font, cursor: callback ? 'pointer' : 'default', overflow: 'hidden', boxShadow: selected ? '0 0 0 1.5px ' + palette.teal : '0 2px 3px #10243308' });
    card.title = [service.name, service.team, service.person, service.summary].filter(Boolean).join(' · ');
    if (callback) {
      card.type = 'button';
      card.setAttribute('aria-pressed', String(selected));
      card.addEventListener('click', () => callback(service.id));
    }
    const name = html('strong', { display: 'block', fontSize: '15px', fontWeight: '750', lineHeight: '1.25', overflowWrap: 'anywhere' }, service.name || service.id);
    card.appendChild(name);
    if (owners) card.appendChild(html('small', { display: 'block', fontSize: '12px', lineHeight: '1.3', color: palette.muted, marginTop: '4px', overflowWrap: 'anywhere' }, [service.team, service.person].filter(Boolean).join(' · ') || 'Owner not supplied'));
    if (service.proposed || service.stale) card.appendChild(html('small', { display: 'block', fontSize: '10px', fontWeight: '750', color: palette.rust, marginTop: '4px' }, [service.proposed && 'PROPOSED', service.stale && 'NOT RECHECKED'].filter(Boolean).join(' · ')));
    return card;
  }

  // Collapse cycles before assigning columns, so cycles cannot force unbounded ranks.
  function columns(services, edges) {
    const adjacency = new Map(services.map(service => [service.id, []]));
    edges.forEach(edge => adjacency.get(edge.from).push(edge.to));
    let next = 0;
    const indices = new Map(), low = new Map(), stack = [], active = new Set(), components = [];
    function visit(id) {
      indices.set(id, next); low.set(id, next++); stack.push(id); active.add(id);
      adjacency.get(id).forEach(target => {
        if (!indices.has(target)) { visit(target); low.set(id, Math.min(low.get(id), low.get(target))); }
        else if (active.has(target)) low.set(id, Math.min(low.get(id), indices.get(target)));
      });
      if (low.get(id) === indices.get(id)) {
        const component = [];
        let member;
        do { member = stack.pop(); active.delete(member); component.push(member); } while (member !== id);
        components.push(component);
      }
    }
    services.forEach(service => { if (!indices.has(service.id)) visit(service.id); });
    const membership = new Map();
    components.forEach((component, index) => component.forEach(id => membership.set(id, index)));
    const ranks = components.map(() => 0);
    for (let pass = 0; pass < components.length; pass++) {
      edges.forEach(edge => {
        const a = membership.get(edge.from), b = membership.get(edge.to);
        if (a !== b) ranks[b] = Math.max(ranks[b], ranks[a] + 1);
      });
    }
    return new Map(services.map(service => [service.id, ranks[membership.get(service.id)]]));
  }

  global.drawArchitecture = function (host, services, edges, selectedId, onSelect, owners, zoom) {
    const nodes = Array.isArray(services) ? services : [];
    const known = new Set(nodes.map(service => service.id));
    const links = (Array.isArray(edges) ? edges : []).filter(edge => known.has(edge.from) && known.has(edge.to));
    const scale = Number.isFinite(zoom) && zoom > 0 ? Math.max(.4, Math.min(3, zoom)) : 1;
    if (!nodes.length) { host.appendChild(html('p', { padding: '30px', color: palette.muted }, 'No services in this view.')); return; }
    const ranks = columns(nodes, links);
    if (!links.length) nodes.forEach((node, index) => ranks.set(node.id, index % Math.min(3, nodes.length)));
    const cycleLinks = links.filter(edge => ranks.get(edge.from) === ranks.get(edge.to)).length;
    const cardWidth = 184, cardHeight = owners ? 110 : 84, gapX = 148, gapY = 62;
    const connected = new Set(links.flatMap(edge => [edge.from, edge.to]));
    const free = nodes.filter(n => !connected.has(n.id));
    const columnsUsed = Math.max(...ranks.values(), Math.min(2, free.length - 1)) + 1;
    const simpleCycle = cycleLinks && links.every(e => e.from !== e.to);
    const margin = 20;
    const counts = new Map(), positions = new Map();
    const upper = 32 + links.filter(edge => ranks.get(edge.to) - ranks.get(edge.from) > 1).length * 64;
    nodes.filter(n => connected.has(n.id)).forEach(node => {
      const rank = ranks.get(node.id), row = counts.get(rank) || 0;
      counts.set(rank, row + 1);
      positions.set(node.id, { x: margin + rank * (cardWidth + gapX), y: upper + row * (cardHeight + gapY), rank });
    });
    const occupied = Math.max(0, ...counts.values());
    free.forEach((n, index) => {
      const rank = index % columnsUsed;
      const row = occupied + Math.floor(index / columnsUsed);
      positions.set(n.id, {x: margin + rank * (cardWidth + gapX), y: upper + row * (cardHeight + gapY), rank});
    });
    const longLoop = links.some(e => {
      const a = positions.get(e.from), b = positions.get(e.to);
      return a.rank === b.rank && Math.abs(a.y - b.y) > cardHeight + gapY;
    });
    const width = 2 * margin + columnsUsed * cardWidth + (columnsUsed - 1) * gapX + ((cycleLinks && !simpleCycle) || longLoop ? 250 : 0);
    const height = Math.max(390, upper + (occupied + Math.ceil(free.length / columnsUsed)) * (cardHeight + gapY) - 30);
    const { inner, drawing } = surface(host, width, height, scale);
    drawing.style.backgroundImage = 'radial-gradient(#d7e0df 1px, transparent 1px)';
    drawing.style.backgroundSize = '17px 17px';
    let upperLane = 0, sideLane = 0;
    const pairCounts = new Map();
    links.forEach(edge => {
      const a = positions.get(edge.from), b = positions.get(edge.to);
      const color = edge.proposed ? palette.rust : palette.teal;
      const key = text(edge.from) + '\u0000' + text(edge.to);
      const parallel = pairCounts.get(key) || 0; pairCounts.set(key, parallel + 1);
      const offset = parallel * 15;
      const ay = a.y + cardHeight / 2 + offset, by = b.y + cardHeight / 2 + offset;
      let path, lx, ly, lw = 150, endX, endY, direction;
      if (a.rank === b.rank && Math.abs(a.y - b.y) === cardHeight + gapY) {
        const down = b.y > a.y;
        const center = a.x + cardWidth / 2;
        const x = center + (down ? -16 : 16);
        const start = a.y + (down ? cardHeight : 0);
        endX = x; endY = b.y + (down ? 0 : cardHeight);
        direction = down ? Math.PI / 2 : -Math.PI / 2;
        path = 'M' + x + ',' + start + ' V' + endY;
        lx = center + (down ? -66 : 66); ly = (start + endY) / 2; lw = 92;
      } else if (a.rank === b.rank) {
        const lane = 24 + (sideLane++ % 4) * 6;
        const x = a.x + cardWidth + lane;
        lw = gapX - lane - 12;
        lx = x + 6 + lw / 2;
        if (edge.from === edge.to) {
          path = 'M' + (a.x + cardWidth) + ',' + (ay - 17) + ' H' + x + ' V' + (ay + 23) + ' H' + (a.x + cardWidth);
          ly = ay + 3;
          endX = a.x + cardWidth; endY = ay + 23; direction = Math.PI;
        } else {
          path = 'M' + (a.x + cardWidth) + ',' + ay + ' H' + x + ' V' + by + ' H' + (b.x + cardWidth);
          ly = (ay + by) / 2;
          endX = b.x + cardWidth; endY = by; direction = Math.PI;
        }
      } else if (b.rank - a.rank > 1) {
        const top = 30 + upperLane++ * 64, start = a.x + cardWidth, end = b.x;
        path = 'M' + start + ',' + ay + ' H' + (start + 22) + ' V' + top + ' H' + (end - 22) + ' V' + by + ' H' + end;
        lx = (start + end) / 2; ly = top; endX = end; endY = by; direction = 0;
      } else {
        const start = a.x + cardWidth, end = b.x, middle = (start + end) / 2;
        path = 'M' + start + ',' + ay + ' C' + middle + ',' + ay + ' ' + middle + ',' + by + ' ' + end + ',' + by;
        lx = middle; ly = (ay + by) / 2 - 19 - offset;
        endX = end; endY = by; direction = 0;
      }
      arrow(drawing, path, color, edge.proposed);
      head(drawing, endX, endY, direction, color);
      label(drawing, edge.label || 'Data flow', lx, ly, lw, color, a.rank === b.rank);
    });
    nodes.forEach(service => {
      const point = positions.get(service.id);
      inner.appendChild(serviceCard(service, point.x, point.y, cardWidth, cardHeight, service.id === selectedId, owners, typeof onSelect === 'function' ? onSelect : null));
    });
  };

  global.drawTrace = function (host, services, steps, selectedStepIndex, onStep) {
    const nodes = Array.isArray(services) ? services : [];
    const rows = Array.isArray(steps) ? steps : [];
    if (!nodes.length) { host.appendChild(html('p', { padding: '30px', color: palette.muted }, 'No trace participants in this view.')); return; }
    const lane = 210, margin = 120;
    const width = Math.max(host.clientWidth, 620, margin * 2 + Math.max(0, nodes.length - 1) * lane);
    const height = Math.max(390, 140 + rows.length * 100);
    const positions = new Map(nodes.map((node, index) => [node.id, nodes.length === 1 ? width / 2 : margin + index * (width - margin * 2) / (nodes.length - 1)]));
    const { inner, drawing } = surface(host, width, height, 1);
    nodes.forEach(service => {
      const x = positions.get(service.id);
      inner.appendChild(serviceCard(service, x - 92, 18, 184, 88, false, true, null));
      drawing.appendChild(svg('line', { x1: x, y1: 108, x2: x, y2: height - 22, stroke: '#85888c', 'stroke-width': 1.5, 'stroke-dasharray': '2 7' }));
    });
    rows.forEach((step, index) => {
      const y = 168 + index * 100;
      const from = positions.get(step.from), to = positions.get(step.to);
      const selected = index === selectedStepIndex;
      const color = step.proposed ? palette.rust : palette.teal;
      if (selected) drawing.appendChild(svg('rect', { x: 12, y: y - 39, width: width - 24, height: 78, rx: 7, fill: palette.selected }));
      let midpoint = width / 2;
      if (from !== undefined && to !== undefined) {
        midpoint = (from + to) / 2;
        if (from === to) {
          arrow(drawing, 'M' + from + ',' + y + ' h65 v24 h-65', color, step.proposed);
          head(drawing, from, y + 24, Math.PI, color);
          midpoint = Math.min(width - 160, from + 66);
        } else {
          arrow(drawing, 'M' + from + ',' + y + ' H' + to, color, step.proposed);
          head(drawing, to, y, to > from ? 0 : Math.PI, color);
        }
      }
      const description = (index + 1) + '. ' + text(step.label || 'Trace step') + (step.proposed ? ' · Proposed' : '') + (from === undefined || to === undefined ? ' · Participant not supplied' : '');
      label(drawing, description, midpoint, y - 22, Math.min(300, width - 30), color);
      const target = html('button', { position: 'absolute', left: '12px', top: y - 42 + 'px', width: width - 24 + 'px', height: '82px', padding: '0', border: selected ? '1px solid #76a6a0' : '1px solid transparent', borderRadius: '7px', background: 'transparent', cursor: 'pointer' });
      target.type = 'button';
      target.setAttribute('aria-label', description + ': ' + text(step.from) + ' to ' + text(step.to));
      target.setAttribute('aria-pressed', String(selected));
      target.title = [description, step.detail].filter(Boolean).join(' · ');
      target.addEventListener('click', () => { if (typeof onStep === 'function') onStep(index); });
      inner.appendChild(target);
    });
    if (!rows.length) inner.appendChild(html('p', { position: 'absolute', top: '160px', left: '30px', color: palette.muted }, 'No trace steps in this view.'));
  };
})(globalThis);
