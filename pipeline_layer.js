// FLS Market Intelligence Platform — Florida Gas Pipeline Layer
// Source: U.S. EIA Natural Gas Interstate & Intrastate Pipelines
// Endpoint: services2.arcgis.com/FiaPA4ga0iQKduv3 (public, no token required)
// Loaded automatically on map init; toggled via Gas Pipelines button.

(function () {
  var PIPELINE_URL =
    'https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/' +
    'Natural_Gas_Interstate_and_Intrastate_Pipelines_1/FeatureServer/0/query?' +
    'where=1%3D1' +
    '&geometry=-87.63%2C24.40%2C-79.97%2C31.00' +
    '&geometryType=esriGeometryEnvelope' +
    '&spatialRel=esriSpatialRelIntersects' +
    '&inSR=4326&outSR=4326' +
    '&outFields=TYPEPIPE%2COperator%2CStatus' +
    '&returnGeometry=true&f=geojson&resultRecordCount=500';

  var TYPE_COLORS = {
    Interstate:  '#e11d48',
    Intrastate:  '#f97316',
    Gathering:   '#a855f7'
  };

  var pipelineLayer = null;
  var pipelinesOn   = false;

  function buildPopup(props) {
    return (
      '<div class="tooltip-box">' +
        '<strong>Gas Pipeline</strong>' +
        '<div style="margin-top:6px">' +
          '<div class="trow"><span class="tlabel">Operator</span>' +
            '<span class="tval">' + (props.Operator || 'Unknown') + '</span></div>' +
          '<div class="trow"><span class="tlabel">Type</span>' +
            '<span class="tval">' + (props.TYPEPIPE || 'Unknown') + '</span></div>' +
          '<div class="trow"><span class="tlabel">Status</span>' +
            '<span class="tval">' + (props.Status || 'Unknown') + '</span></div>' +
          '<div class="trow"><span class="tlabel">Source</span>' +
            '<span class="tval">U.S. EIA</span></div>' +
        '</div>' +
      '</div>'
    );
  }

  function loadPipelines() {
    pipelineLayer = L.layerGroup();
    fetch(PIPELINE_URL)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        (data.features || []).forEach(function (feat) {
          var color = TYPE_COLORS[feat.properties.TYPEPIPE] || '#94a3b8';
          L.geoJSON(feat, { style: { color: color, weight: 2, opacity: 0.8 } })
            .bindPopup(buildPopup(feat.properties), { maxWidth: 260 })
            .addTo(pipelineLayer);
        });
        pipelineLayer.addTo(map);
        pipelinesOn = true;
        var btn = document.getElementById('btn-pipelines');
        if (btn) { btn.style.background = '#e11d48'; btn.style.color = '#fff'; }
      })
      .catch(function (e) { console.warn('Pipeline layer load failed:', e); });
  }

  function togglePipelines() {
    if (!pipelineLayer) return;
    var btn = document.getElementById('btn-pipelines');
    if (pipelinesOn) {
      map.removeLayer(pipelineLayer);
      if (btn) { btn.style.background = '#141414'; btn.style.color = '#aaa'; }
      pipelinesOn = false;
    } else {
      pipelineLayer.addTo(map);
      if (btn) { btn.style.background = '#e11d48'; btn.style.color = '#fff'; }
      pipelinesOn = true;
    }
  }

  window.togglePipelines = togglePipelines;

  function addButton() {
    var controls = document.querySelector('.controls');
    if (!controls || document.getElementById('btn-pipelines')) return;
    var btn = document.createElement('button');
    btn.id = 'btn-pipelines';
    btn.textContent = 'Gas Pipelines';
    btn.style.cssText =
      'background:#141414;color:#aaa;border:1px solid #333;border-radius:5px;' +
      'padding:0 12px;height:28px;font-size:11px;font-weight:500;cursor:pointer;' +
      'font-family:inherit;white-space:nowrap;margin-left:4px;';
    btn.onclick = togglePipelines;
    controls.appendChild(btn);
  }

  function init() {
    if (typeof map === 'undefined' || !map._loaded) {
      setTimeout(init, 150);
      return;
    }
    addButton();
    loadPipelines();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
