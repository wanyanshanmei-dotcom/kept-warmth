(() => {
  const section = document.getElementById('method');
  function connectPixel(diagram, marker, enlarged, markerEdge, enlargedEdge) {
    const edges = diagram.querySelectorAll('.pixel-connector');

    function positionLines() {
      const bounds = diagram.getBoundingClientRect();
      const small = marker.getBoundingClientRect();
      const large = enlarged.getBoundingClientRect();
      const startX = small[markerEdge] - bounds.left - diagram.clientLeft;
      const run = large[enlargedEdge] - small[markerEdge];

      for (const line of edges) {
        const edge = line.dataset.pixelEdge;
        const startY = small[edge] - bounds.top - diagram.clientTop;
        const rise = large[edge] - small[edge];
        line.style.left = startX + 'px';
        line.style.top = startY + 'px';
        line.style.width = Math.hypot(run, rise) + 'px';
        line.style.transform = 'rotate(' + Math.atan2(rise, run) + 'rad)';
      }
    }

    const observer = new ResizeObserver(positionLines);
    observer.observe(diagram);
    observer.observe(enlarged);
    positionLines();
  }

  const patch = section.querySelector('.pixel-example');
  connectPixel(patch, patch.querySelector('.pixel-marker'), patch.querySelector('.pixel-magnified'), 'right', 'left');

  const target = section.querySelector('.color-result');
  connectPixel(target, target.querySelector('.pixel-marker'), target.querySelector('.color-target-value'), 'left', 'right');
})();
