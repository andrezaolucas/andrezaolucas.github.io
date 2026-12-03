(function () {
  'use strict';

  var gsap = window.gsap;
  var svgNS = 'http://www.w3.org/2000/svg';
  var mounted;

  function add(parent, tag, className, text) {
    var node = document.createElement(tag);
    node.className = className;
    if (text != null) node.textContent = text;
    parent.appendChild(node);
    return node;
  }

  function bubble(parent, direction, text) {
    return add(parent, 'div', 'cover-bubble cover-bubble-' + direction, text);
  }

  function enter(timeline, node, at, y, duration) {
    timeline.fromTo(node, { opacity: 0, y: y }, {
      opacity: 1, y: 0, duration: duration, ease: 'power2.out'
    }, at);
  }

  function arrival(scene, copy, framing) {
    var timeline = gsap.timeline({ paused: true });
    var message = add(scene, 'div', 'cover-arrival');
    add(message, 'div', 'cover-channel', copy.channel);
    bubble(message, 'in', copy.messages[0]);
    enter(timeline, message, 0.06, 9, 0.23);
    timeline.fromTo(scene, { scale: 1.6 }, {
      scale: framing === 'close' ? 1.6 : 1.25, duration: 1.4, ease: 'power1.out'
    }, 0);
    return timeline;
  }

  function conversation(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var stack = add(scene, 'div', 'cover-conversation');
    add(stack, 'div', 'cover-channel', copy.channel);
    bubble(stack, 'in', copy.messages[0]);
    var slot = add(stack, 'div', 'cover-answer');
    var answer = bubble(slot, 'out', copy.messages[1]);
    var typing = bubble(slot, 'out');
    typing.classList.add('cover-typing');
    var dots = [add(typing, 'i', ''), add(typing, 'i', ''), add(typing, 'i', '')];
    var reply = bubble(stack, 'in', copy.messages[2]);

    timeline.set(stack, { y: 15 }, 0)
      .to(stack, { y: 7, duration: 0.17, ease: 'power2.out' }, 0.13)
      .fromTo(dots, { y: 0, opacity: 0.55 }, {
        y: -3, opacity: 1, duration: 0.13, stagger: 0.085, yoyo: true, repeat: 1
      }, 0.27)
      .to(typing, { opacity: 0, duration: 0.09 }, 0.68)
      .to(stack, { y: 0, duration: 0.19, ease: 'power2.out' }, 0.72)
      .to(stack, { y: -8, duration: 0.19, ease: 'power2.out' }, 1.17)
      .to({}, { duration: 1.8 }, 0);
    enter(timeline, typing, 0.13, 5, 0.16);
    enter(timeline, answer, 0.72, 7, 0.2);
    enter(timeline, reply, 1.17, 8, 0.23);
    return timeline;
  }

  // Abertura contínua: começa fechada na primeira mensagem e a câmera recua para a conversa, sem corte.
  function talk(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    scene.classList.add('cover-scene-talk');
    var stack = add(scene, 'div', 'cover-conversation');
    add(stack, 'div', 'cover-channel', copy.channel);
    var first = bubble(stack, 'in', copy.messages[0]);
    var slot = add(stack, 'div', 'cover-answer');
    var answer = bubble(slot, 'out', copy.messages[1]);
    var typing = bubble(slot, 'out');
    typing.classList.add('cover-typing');
    var dots = [add(typing, 'i', ''), add(typing, 'i', ''), add(typing, 'i', '')];
    var reply = bubble(stack, 'in', copy.messages[2]);
    var start = 1.7;   // quando a câmera começa a recuar

    timeline.set(stack, { y: 15 }, 0)
      .fromTo(first, { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 0.08)
      .fromTo(scene, { scale: 1.55 }, { scale: 1.34, duration: start, ease: 'power1.out' }, 0)
      .to(scene, { scale: 1, duration: 0.8, ease: 'power2.inOut' }, start)
      .to(stack, { y: 7, duration: 0.3, ease: 'power2.out' }, start + 0.35)
      .fromTo(dots, { y: 0, opacity: 0.55 }, {
        y: -3, opacity: 1, duration: 0.16, stagger: 0.1, yoyo: true, repeat: 1
      }, start + 0.55)
      .to(typing, { opacity: 0, duration: 0.12 }, start + 1.05)
      .to(stack, { y: 0, duration: 0.25, ease: 'power2.out' }, start + 1.1)
      .to(stack, { y: -8, duration: 0.25, ease: 'power2.out' }, start + 1.75)
      .to({}, { duration: start + 2.6 }, 0);
    enter(timeline, typing, start + 0.35, 5, 0.2);
    enter(timeline, answer, start + 1.1, 7, 0.26);
    enter(timeline, reply, start + 1.75, 8, 0.28);
    return timeline;
  }

  function fields(card, copy) {
    var list = add(card, 'dl', 'cover-fields');
    return copy.fields.map(function (pair) {
      var row = add(list, 'div', 'cover-field');
      add(row, 'dt', 'cover-label', pair[0]);
      return add(add(row, 'dd', ''), 'span', 'cover-value', pair[1]);
    });
  }

  function markWords(node, message, words) {
    var offset = 0;
    var marks = words.map(function (word) {
      var index = message.indexOf(word, offset);
      node.appendChild(document.createTextNode(message.slice(offset, index)));
      var key = add(node, 'span', 'cover-key', word);
      var glow = add(key, 'i', 'cover-key-glow');
      offset = index + word.length;
      return { key: key, glow: glow };
    });
    node.appendChild(document.createTextNode(message.slice(offset)));
    return marks;
  }

  // Os offsets locais não incluem o zoom da cena nem a animação de entrada do site.
  function positionIn(node, scene, offset) {
    var distance = 0;
    while (node && node !== scene) {
      distance += node[offset];
      node = node.offsetParent;
    }
    return distance;
  }

  function collection(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var layout = add(scene, 'div', 'cover-collection');
    var chat = add(layout, 'div', 'cover-excerpts');
    var demand = markWords(bubble(chat, 'in'), copy.messages[0], [copy.fields[0][1]]);
    bubble(chat, 'out', copy.messages[1]);
    var address = markWords(bubble(chat, 'in'), copy.messages[2], [copy.fields[1][1], copy.fields[2][1]]);
    var values = fields(add(layout, 'div', 'cover-card'), copy);

    demand.concat(address).forEach(function (mark, index) {
      var value = values[index];
      var flight = add(scene, 'span', 'cover-flight', value.textContent);
      var at = 0.13 + index * 0.43;
      timeline.to(mark.glow, { opacity: 1, duration: 0.13 }, at)
        .fromTo(flight, {
          opacity: 1,
          x: function () { return positionIn(mark.key, scene, 'offsetLeft'); },
          y: function () { return positionIn(mark.key, scene, 'offsetTop'); }
        }, {
          x: function () { return positionIn(value, scene, 'offsetLeft'); },
          y: function () { return positionIn(value, scene, 'offsetTop'); },
          duration: 0.28, ease: 'power2.inOut', immediateRender: false
        }, at + 0.13)
        .set(flight, { opacity: 0 }, at + 0.41)
        .fromTo(value, { opacity: 0, y: 3 }, { opacity: 1, y: 0, duration: 0.16 }, at + 0.41);
    });
    timeline.fromTo(scene, { scale: 1, xPercent: 0 }, {
      scale: 1.35, xPercent: -4, duration: 1.8, ease: 'power2.in'
    }, 0);
    return timeline;
  }

  function reading(scene, copy, framing) {
    var timeline = gsap.timeline({ paused: true });
    var meterOnly = framing === 'meter';
    var card = add(scene, 'div', 'cover-card cover-reading');
    if (meterOnly) scene.classList.add('cover-scene-meter');
    if (!meterOnly) {
      fields(card, copy);
      var labels = add(card, 'div', 'cover-tags');
      copy.tags.forEach(function (text, index) {
        var tag = add(labels, 'span', 'cover-tag', text);
        timeline.fromTo(tag, { opacity: 0, scale: 0.78, y: 4 }, {
          opacity: 1, scale: 1, y: 0, duration: 0.23, ease: 'back.out(2)'
        }, 0.1 + index * 0.26);
      });
    }

    var meter = add(card, 'div', 'cover-meter');
    var heading = add(meter, 'div', 'cover-meter-heading cover-label');
    add(heading, 'span', '', copy.sentiment[0]);
    var status = add(heading, 'div', 'cover-meter-status');
    var neutral = add(status, 'span', '', copy.sentiment[1]);
    var dissatisfied = add(status, 'span', 'cover-meter-red', copy.sentiment[2]);
    var track = add(meter, 'div', 'cover-track');
    var travel = add(track, 'div', 'cover-travel');
    var marker = add(travel, 'span', 'cover-marker');
    var red = add(marker, 'i', '');
    var slide = meterOnly ? 0.13 : 0.58;
    var lock = slide + 0.46;

    timeline.set(scene, { scale: 1.35, y: meterOnly ? 0 : 16 }, 0)
      .fromTo(travel, { xPercent: 0 }, { xPercent: 41, duration: 0.46, ease: 'power2.inOut' }, slide)
      .to(neutral, { opacity: 0, duration: 0.11 }, lock)
      .fromTo([red, dissatisfied], { opacity: 0 }, { opacity: 1, duration: 0.11 }, lock)
      .to(scene, { scale: 1.6, duration: 0.25, ease: 'power3.out' }, lock)
      .to({}, { duration: meterOnly ? 1 : 1.6 }, 0);
    return timeline;
  }

  var focusPoint = [50, 50];
  var corePoints = [[22, 36], [36, 19], [34, 68], focusPoint, [62, 73], [58, 35], [73, 72]];

  function svgNode(parent, tag, attributes) {
    var node = document.createElementNS(svgNS, tag);
    Object.keys(attributes).forEach(function (name) {
      node.setAttribute(name, attributes[name]);
    });
    parent.appendChild(node);
    return node;
  }

  function mapImage(parent, file) {
    var image = add(parent, 'img', 'cover-map-image');
    image.alt = '';
    image.src = 'cover-assets/' + file;
    return image;
  }

  function mapFrame(scene, copy) {
    scene.classList.add('cover-scene-territory');
    add(scene, 'small', 'cover-map-credit', copy.map.credit);
    return add(scene, 'div', 'cover-map-camera');
  }

  function mapPoint(parent, point, className) {
    var node = add(parent, 'span', className);
    node.style.left = point[0] + '%';
    node.style.top = point[1] + '%';
    return node;
  }

  function openMap(parent) {
    var view = add(parent, 'div', 'cover-map-view');
    mapImage(view, 'mapa-aberto.png');
    add(view, 'div', 'cover-map-heat');
    corePoints.forEach(function (point) {
      mapPoint(view, point, 'cover-core-marker');
    });
    var focus = mapPoint(view, focusPoint, 'cover-map-focus');
    return { view: view, focus: focus, pin: add(focus, 'span', 'cover-map-pin') };
  }

  function layersPanel(scene, copy) {
    var panel = add(scene, 'div', 'cover-map-panel cover-layer-panel');
    add(panel, 'h3', 'cover-map-title', copy.map.layers);
    copy.map.layerItems.forEach(function (name, index) {
      var row = add(panel, 'div', 'cover-layer');
      add(row, 'span', index === 0 ? 'cover-layer-heat' : 'cover-layer-core');
      add(row, 'span', '', name);
    });
    return panel;
  }

  function map(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var camera = mapFrame(scene, copy);
    var open = openMap(camera);
    layersPanel(scene, copy);
    var waves = [add(open.focus, 'span', 'cover-map-wave'), add(open.focus, 'span', 'cover-map-wave')];

    timeline.set(camera, { scale: 1.7 }, 0)
      .set(open.pin, { y: -34, opacity: 0 }, 0)
      .to(camera, { scale: 1, duration: 0.85, ease: 'power3.inOut' }, 0.68)
      .to(open.pin, {
        y: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.5)'
      }, 0.08)
      .fromTo(waves, { scale: 0.45, opacity: 0.8 }, {
        scale: 2.9, opacity: 0, duration: 0.65, stagger: 0.14, ease: 'power1.out', immediateRender: false
      }, 0.45)
      .to({}, { duration: 2.2 }, 0);
    return timeline;
  }

  function corePanel(scene, copy) {
    var panel = add(scene, 'div', 'cover-map-panel cover-core-panel');
    add(panel, 'h3', 'cover-map-title', copy.core.title);
    add(panel, 'p', 'cover-core-region', copy.core.region);
    add(panel, 'h4', 'cover-map-label', copy.core.progress);
    var track = add(panel, 'div', 'cover-core-progress');
    add(track, 'span', '');
    add(panel, 'h4', 'cover-map-label', copy.core.membersLabel);
    var members = add(panel, 'ul', 'cover-core-members');
    copy.core.members.forEach(function (name) {
      var row = add(members, 'li', 'cover-core-member');
      add(row, 'span', 'cover-member-dot');
      add(row, 'span', '', name);
    });
    return { panel: panel, firstMember: members.firstElementChild };
  }

  function mapCursor(scene) {
    var cursor = add(scene, 'span', 'cover-map-cursor');
    var arrow = svgNode(cursor, 'svg', { viewBox: '0 0 15 19', focusable: 'false' });
    svgNode(arrow, 'path', { d: 'M1 1L13 11L8 12L10 17L7 18L5 13L1 16Z' });
    return { arrow: cursor, ring: add(cursor, 'span', 'cover-map-click') };
  }

  function moveCursor(timeline, cursor, scene, target, at, duration, start) {
    if (start) {
      timeline.set(cursor.arrow, {
        x: function () { return scene.clientWidth * start[0]; },
        y: function () { return scene.clientHeight * start[1]; },
        opacity: 0
      }, 0).to(cursor.arrow, { opacity: 1, duration: 0.13 }, at);
    }
    timeline.to(cursor.arrow, {
      x: function () {
        var bounds = target.getBoundingClientRect();
        return bounds.left - scene.getBoundingClientRect().left + Math.min(bounds.width / 2, 18);
      },
      y: function () {
        var bounds = target.getBoundingClientRect();
        return bounds.top - scene.getBoundingClientRect().top + bounds.height / 2;
      },
      duration: duration, ease: 'power2.inOut'
    }, at);
  }

  function cursorClick(timeline, cursor, at) {
    timeline.fromTo(cursor.ring, { scale: 0.45, opacity: 1 }, {
      scale: 1.65, opacity: 0, duration: 0.25, ease: 'power2.out', immediateRender: false
    }, at);
  }

  function core(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var camera = mapFrame(scene, copy);
    var open = openMap(camera);
    var detail = mapImage(camera, 'mapa-fechado.png');
    var layers = layersPanel(scene, copy);
    var panel = corePanel(scene, copy).panel;
    var cursor = mapCursor(scene);

    timeline.set(open.view, { scale: 1 }, 0)
      .set(detail, { opacity: 0 }, 0)
      .set(layers, { opacity: 1 }, 0)
      .set(panel, { xPercent: 105, opacity: 0 }, 0);
    moveCursor(timeline, cursor, scene, open.focus, 0.06, 0.41, [0.27, 0.67]);
    cursorClick(timeline, cursor, 0.47);
    timeline.to(cursor.arrow, { opacity: 0, duration: 0.16 }, 0.65)
      .to(open.view, { scale: 1.5, duration: 0.85, ease: 'power2.inOut' }, 0.52)
      .to(detail, { opacity: 1, duration: 0.62, ease: 'power2.inOut' }, 0.73)
      .to(layers, { opacity: 0, duration: 0.25 }, 0.58)
      .to(panel, {
        xPercent: 0, opacity: 1, duration: 0.42, ease: 'power3.out'
      }, 0.99)
      .to({}, { duration: 2 }, 0);
    return timeline;
  }

  function voter(scene, copy, framing) {
    var timeline = gsap.timeline({ paused: true });
    var camera = mapFrame(scene, copy);
    mapImage(camera, 'mapa-fechado.png');
    var coreInfo = corePanel(scene, copy);
    var card = add(scene, 'div', 'cover-card cover-reading cover-map-panel cover-voter-panel');
    add(card, 'h3', 'cover-map-title', copy.voter.title);
    add(card, 'h4', 'cover-map-label', copy.voter.fields);
    fields(card, copy);
    var labels = add(card, 'div', 'cover-tags');
    copy.tags.forEach(function (tag) { add(labels, 'span', 'cover-tag', tag); });
    var sentiment = add(card, 'div', 'cover-meter-heading cover-label');
    add(sentiment, 'span', '', copy.sentiment[0]);
    add(sentiment, 'span', 'cover-meter-red', copy.sentiment[2]);
    var chat = add(card, 'button', 'cover-open-chat', copy.voter.chat);
    chat.type = 'button';
    chat.tabIndex = -1;

    var cursor = mapCursor(scene);
    timeline.set(coreInfo.panel, { x: 0, opacity: 1 }, 0)
      .set(card, { x: 12, opacity: 0, scale: 1 }, 0);
    moveCursor(timeline, cursor, scene, coreInfo.firstMember, 0.04, 0.38, [0.48, 0.5]);
    cursorClick(timeline, cursor, 0.42);
    timeline.to(cursor.arrow, { opacity: 0, duration: 0.15 }, 0.56)
      .to(coreInfo.panel, { opacity: 0, x: 12, duration: 0.22 }, 0.57)
      .to(card, {
        x: 0, opacity: 1, duration: 0.23, ease: 'power2.out'
      }, 0.56)
      .to(card, { scale: 1.25, duration: 0.25, ease: 'power3.out' }, 0.79);

    if (framing === 'open-chat') {
      timeline.to(cursor.arrow, { opacity: 1, duration: 0.14 }, 1.4);
      moveCursor(timeline, cursor, scene, chat, 1.4, 0.47);
      cursorClick(timeline, cursor, 1.87);
    }
    timeline.to({}, { duration: framing === 'open-chat' ? 2.2 : 1.8 }, 0);
    return timeline;
  }

  /* ---------- Mapa Estratégico: reprodução da tela real da AgenzAi ----------
     Camadas com caixas de seleção, busca por território e foco no bairro.
     O mapa é uma imagem real do Mapbox (estilo dark-v11); os eleitores são pontos fictícios. */
  var ICONS = {
    network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 011-1h12a1 1 0 011 1v3M12 12V8"/>',
    users: '<path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>',
    layers: '<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z"/><circle cx="12" cy="10" r="3"/>',
    map: '<path d="M9 3L3 6v15l6-3 6 3 6-3V3l-6 3z"/><path d="M9 3v15M15 6v15"/>',
    chart: '<path d="M3 3v18h18"/><path d="M8 17V9M13 17V5M18 17v-3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>'
  };
  function ico(parent, name, className) {
    var holder = add(parent, 'span', className || 'sm-ico');
    holder.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
    return holder;
  }
  function dots(svg, list, radius) {
    return list.map(function (point) {
      return svgNode(svg, 'circle', { cx: point[0], cy: point[1], r: radius, 'class': 'sm-dot' });
    });
  }
  function strategic(scene, copy) {
    var geo = window.COVER_GEO, c = copy.strategic, rio = geo.views.rio, bairro = geo.views.bangu;
    var timeline = gsap.timeline({ paused: true });
    scene.classList.add('cover-scene-strategic');

    // palco de 548 x 310, centrado: as coordenadas dos pontos batem com a imagem do mapa
    var stage = add(scene, 'div', 'sm-stage');
    var near = add(stage, 'div', 'sm-layer');
    mapImage(near, 'mapa-bangu.png');
    var nearSvg = svgNode(near, 'svg', { viewBox: '0 0 548 310', 'class': 'sm-svg' });
    svgNode(nearSvg, 'path', { d: bairro.outline, 'class': 'sm-outline' });
    dots(nearSvg, bairro.bangu, 3.3);

    var far = add(stage, 'div', 'sm-layer sm-far');
    far.style.transformOrigin = rio.center[0] + 'px ' + rio.center[1] + 'px';
    mapImage(far, 'mapa-rio.png');
    var farSvg = svgNode(far, 'svg', { viewBox: '0 0 548 310', 'class': 'sm-svg' });
    var outline = svgNode(farSvg, 'path', { d: rio.outline, 'class': 'sm-outline' });
    var others = dots(farSvg, rio.others, 2.1);
    var locals = dots(farSvg, rio.bangu, 2.1);
    var cores = [[250, 96], [331, 150], [300, 196], [208, 168], [372, 158]].map(function (point) {
      return svgNode(farSvg, 'circle', { cx: point[0], cy: point[1], r: 5, 'class': 'sm-core' });
    });

    // contadores no topo, como os do produto
    var total = rio.others.length + rio.bangu.length;
    var badges = add(scene, 'div', 'sm-badges');
    add(add(badges, 'span', 'sm-badge sm-live'), 'i', '');
    [['network', 5, c.badges[0]], [null, 38, c.badges[1]], ['users', total, c.badges[2]]].forEach(function (item) {
      var badge = add(badges, 'span', 'sm-badge');
      if (item[0]) ico(badge, item[0]);
      add(badge, 'b', '', String(item[1]));
      add(badge, 'span', '', item[2]);
    });

    // painel "Camadas"
    var layers = add(scene, 'div', 'sm-panel sm-layers');
    var head = add(layers, 'div', 'sm-head');
    add(head, 'span', 'sm-title', c.layersTitle);
    ico(head, 'x', 'sm-ico sm-close');
    var rows = [['network', true], ['users', false], ['layers', false], ['pin', false], ['map', false], ['chart', false]].map(function (item, index) {
      var row = add(layers, 'div', 'sm-row' + (item[1] ? ' is-on' : ''));
      var box = add(row, 'span', 'sm-box');
      box.innerHTML = '<svg viewBox="0 0 10 10" fill="none"><path d="M2 5L4 7L8 3" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var on = add(row, 'span', 'sm-row-on');
      ico(on, item[0]);
      add(on, 'span', '', c.layers[index]);
      var off = add(row, 'span', 'sm-row-off');
      ico(off, item[0]);
      add(off, 'span', '', c.layers[index]);
      return { row: row, box: box.firstChild, fill: box, on: on, off: off };
    });
    var voters = rows[1];

    // painel "Território"
    var territory = add(scene, 'div', 'sm-panel sm-territory');
    var tmain = add(territory, 'div', 'sm-tmain');
    var thead = add(tmain, 'div', 'sm-thead');
    add(thead, 'span', 'sm-title', c.territoryTitle);
    var count = add(thead, 'span', 'sm-count', rio.bangu.length + ' ' + c.voters);
    var field = add(tmain, 'div', 'sm-field');
    ico(field, 'search', 'sm-ico sm-search');
    var placeholder = add(field, 'span', 'sm-placeholder', c.search);
    var typed = add(field, 'span', 'sm-typed', '');
    var results = add(territory, 'div', 'sm-results');
    add(results, 'span', 'sm-group', c.group);
    var option = add(results, 'span', 'sm-option', c.place);
    var picked = add(territory, 'div', 'sm-picked');
    var chip = add(picked, 'span', 'sm-chip');
    add(chip, 'b', '', c.group);
    add(chip, 'span', '', c.place);
    add(chip, 'em', '', String(rio.bangu.length));
    ico(chip, 'x', 'sm-ico sm-chip-x');
    var sum = add(picked, 'div', 'sm-total');
    add(sum, 'span', '', c.total);
    add(sum, 'b', '', rio.bangu.length + ' ' + c.voters);

    // controles do mapa, como no Mapbox
    var zoom = add(scene, 'div', 'sm-zoom');
    add(zoom, 'span', '', '+');
    add(zoom, 'span', '', '−');
    add(scene, 'span', 'sm-info', 'i');

    var cursor = mapCursor(scene);
    var ui = [badges, layers, territory, zoom];

    // estado inicial
    timeline.set([others, locals], { opacity: 0, attr: { r: 0 } }, 0)
      .set([outline, results, picked, count, typed, voters.on, voters.box], { opacity: 0 }, 0)
      .set(voters.off, { opacity: 1 }, 0)   // volta a mostrar o rótulo apagado a cada repetição do filme
      .set(near, { opacity: 0 }, 0)
      .fromTo(ui, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out' }, 0);

    // 1. liga a camada "Eleitores"
    moveCursor(timeline, cursor, scene, voters.row, 0.35, 0.5, [0.52, 0.78]);
    cursorClick(timeline, cursor, 0.88);
    timeline.to([voters.on, voters.box], { opacity: 1, duration: 0.1 }, 0.9)
      .to(voters.off, { opacity: 0, duration: 0.1 }, 0.9)
      .fromTo(voters.fill, { backgroundColor: 'rgba(99,102,241,0)', borderColor: 'rgba(255,255,255,0.15)' },
        { backgroundColor: '#6366f1', borderColor: '#6366f1', duration: 0.1, immediateRender: false }, 0.9);

    // Os pontos acendem no lugar, em onda, do centro do mapa para fora.
    // Cada um cresce do próprio centro (anima o raio, não a posição).
    var wave = others.concat(locals).map(function (dot) {
      var dx = Number(dot.getAttribute('cx')) - 274, dy = Number(dot.getAttribute('cy')) - 155;
      return { dot: dot, far: Math.sqrt(dx * dx + dy * dy) };
    }).sort(function (a, b) { return a.far - b.far; });
    var reach = wave.length ? wave[wave.length - 1].far || 1 : 1;
    wave.forEach(function (item) {
      var at = 0.95 + (item.far / reach) * 0.65;
      timeline.to(item.dot, { opacity: 0.9, duration: 0.22, ease: 'power1.out' }, at)
        .to(item.dot, { attr: { r: 2.1 }, duration: 0.42, ease: 'back.out(2.6)' }, at);
    });

    // 2. busca o território
    moveCursor(timeline, cursor, scene, field, 1.65, 0.42);
    cursorClick(timeline, cursor, 2.07);
    timeline.to(placeholder, { opacity: 0, duration: 0.08 }, 2.12)
      .to(typed, { opacity: 1, duration: 0.05 }, 2.12);
    var letters = { n: 0 };
    timeline.to(letters, {
      n: c.query.length, duration: 0.5, ease: 'none',
      onUpdate: function () { typed.textContent = c.query.slice(0, Math.round(letters.n)); }
    }, 2.15)
      .fromTo(results, { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.18, immediateRender: false }, 2.32);
    moveCursor(timeline, cursor, scene, option, 2.72, 0.28);
    cursorClick(timeline, cursor, 3.0);

    // 3. seleciona: só o bairro fica, com contorno, e o mapa voa até ele
    timeline.to(results, { opacity: 0, duration: 0.1 }, 3.05)
      .to(typed, { opacity: 0, duration: 0.08 }, 3.05)
      .to(placeholder, { opacity: 1, duration: 0.1 }, 3.1)
      .fromTo([picked, count], { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.2, immediateRender: false }, 3.08)
      .to(others.concat(cores), { opacity: 0, duration: 0.3 }, 3.1)
      .to(outline, { opacity: 1, duration: 0.3 }, 3.1)
      .to(cursor.arrow, { opacity: 0, duration: 0.2 }, 3.3)
      .to(far, {
        scale: geo.scale, x: 274 - rio.center[0], y: 155 - rio.center[1],
        duration: 1.2, ease: 'power2.inOut'
      }, 3.25)
      .to(near, { opacity: 1, duration: 0.45, ease: 'power1.in' }, 3.95)
      .to(far, { opacity: 0, duration: 0.2 }, 4.4)
      .fromTo(near, { scale: 1 }, { scale: 1.05, duration: 1.6, ease: 'none', immediateRender: false }, 4.4)
      .to({}, { duration: 6 }, 0);
    return timeline;
  }

  function closing(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var content = add(scene, 'div', 'cover-closing');
    var brand = add(content, 'div', 'cover-brand');
    var logo = add(brand, 'img', '');
    logo.src = 'agenzai-icon.png';
    logo.alt = '';
    add(brand, 'span', '', window.CONTENT.marks.agenzai.name);
    add(content, 'p', 'cover-tagline', copy.tagline);
    var result = add(content, 'p', 'cover-result', copy.result);
    enter(timeline, result, 0.61, 6, 0.26);
    timeline.to({}, { duration: 1.4 }, 0);
    return timeline;
  }

  // A duração de cada entrada inclui o intervalo de leitura antes do próximo corte.
  /* ---------- Bipo: iPhone e iPad lado a lado ----------
     As telas são gravações do próprio app rodando nos simuladores de iPhone e de iPad (modo de
     demonstração). Aqui só existem as molduras dos aparelhos, a legenda e o indicador de toque. */
  function bpVideo(screen, clip) {
    var video = add(screen, 'video', 'bp-clip');
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('muted', '');
    video.preload = 'auto';
    video.src = 'cover-assets/' + clip + '.mp4';
    return video;
  }
  function bpPlay(timeline, video, at) {
    timeline.call(function () {
      try { video.currentTime = 0; } catch (error) { /* ainda carregando */ }
      var started = video.play();
      if (started && started.catch) started.catch(function () {});
    }, null, at || 0.02);
  }
  function bpDuo(scene, copy, caption, mark) {
    mark = mark || 'bipo';
    scene.classList.add('cover-scene-bipo');
    if (mark !== 'bipo') scene.classList.add('cover-scene-' + mark);
    var side = add(scene, 'div', 'bp-side');
    var brand = add(side, 'div', 'bp-brand');
    var logo = add(brand, 'img', '');
    logo.src = window.CONTENT.marks[mark].img;
    logo.alt = '';
    add(brand, 'span', '', window.CONTENT.marks[mark].name);
    var texts = add(side, 'div', 'bp-texts');
    var label = add(texts, 'p', 'bp-caption', caption);
    var devices = add(scene, 'div', 'bp-devices');
    var phone = add(add(devices, 'div', 'bp-device bp-phone'), 'div', 'bp-screen');
    var pad = add(add(devices, 'div', 'bp-device bp-pad'), 'div', 'bp-screen');
    return { texts: texts, label: label, devices: devices, phone: phone, pad: pad };
  }
  function bpSwap(timeline, duo, text, at) {
    var next = add(duo.texts, 'p', 'bp-caption', text);
    timeline.set(next, { opacity: 0 }, 0)
      .to(duo.label, { opacity: 0, duration: 0.25 }, at)
      .to(next, { opacity: 1, duration: 0.3 }, at + 0.2);
    duo.label = next;
  }
  // Amplia a gravação dentro da tela do aparelho, em torno de um ponto.
  function bpZoom(timeline, video, origin, scale, at, duration) {
    timeline.set(video, { transformOrigin: origin, scale: 1 }, 0)
      .to(video, { scale: scale, duration: duration, ease: 'power2.inOut' }, at);
  }
  // Indicador de toque: aparece, aperta e some. x e y em porcentagem da tela do aparelho.
  function bpTouch(timeline, screen, x, y, at) {
    var dot = add(screen, 'i', 'bp-touch');
    dot.style.left = x + '%';
    dot.style.top = y + '%';
    timeline.set(dot, { opacity: 0, scale: 1.5 }, 0)
      .to(dot, { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out' }, at)
      .to(dot, { scale: 0.72, duration: 0.1 }, at + 0.26)
      .to(dot, { opacity: 0, scale: 1.25, duration: 0.24 }, at + 0.4);
  }

  // No iPhone: segurar para falar. No iPad: o recado chega como notificação, a pessoa toca e vira ao vivo.
  function bipoSend(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var duo = bpDuo(scene, copy, copy.bipo.captions[0]);
    var talk = bpVideo(duo.phone, 'bipo-falar');
    var notice = bpVideo(duo.pad, 'bipo-ipad-recado');
    var live = bpVideo(duo.pad, 'bipo-ipad-andre');
    bpPlay(timeline, talk);
    bpPlay(timeline, notice);
    timeline.set(live, { opacity: 0 }, 0);
    bpSwap(timeline, duo, copy.bipo.captions[1], 1.9);       // a notificação aparece em 1,8 s
    bpTouch(timeline, duo.pad, 36, 4.6, 2.85);
    bpPlay(timeline, live, 3.2);
    timeline.to(live, { opacity: 1, duration: 0.35 }, 3.3);
    bpSwap(timeline, duo, copy.bipo.captions[2], 4.1);       // o iPhone mostra "estou aqui!"
    timeline.to({}, { duration: 7.4 }, 0);
    return timeline;
  }

  // Ao vivo com cadeado e, depois de travar, a dublagem ligada com um toque. No iPad, o amigo na conversa.
  function bipoDub(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var duo = bpDuo(scene, copy, copy.bipo.captions[3]);
    var hold = bpVideo(duo.phone, 'bipo-cadeado');
    var locked = bpVideo(duo.phone, 'bipo-dublar');
    bpPlay(timeline, hold);
    bpPlay(timeline, bpVideo(duo.pad, 'bipo-ipad-andre'));
    var padLocked = bpVideo(duo.pad, 'bipo-ipad-travado');
    timeline.set([locked, padLocked], { opacity: 0 }, 0);
    bpPlay(timeline, locked, 2.8);
    bpPlay(timeline, padLocked, 2.8);
    timeline.to([locked, padLocked], { opacity: 1, duration: 0.35 }, 2.9);
    bpSwap(timeline, duo, copy.bipo.captions[4], 4.9);
    bpTouch(timeline, duo.phone, 41, 78.6, 6.0);             // os dois botões ficam azuis perto de 6,4 s
    bpTouch(timeline, duo.pad, 44, 79.5, 6.0);
    bpSwap(timeline, duo, copy.bipo.captions[7], 8.3);
    timeline.to({}, { duration: 11.2 }, 0);
    return timeline;
  }

  // Chamada de atenção: no iPhone as opções de toque; no iPad a notificação chegando.
  function bipoPoke(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var duo = bpDuo(scene, copy, copy.bipo.captions[5]);
    var options = bpVideo(duo.phone, 'bipo-atencao');
    var alertClip = bpVideo(duo.pad, 'bipo-ipad-tap');
    bpPlay(timeline, options);
    bpPlay(timeline, alertClip);
    bpTouch(timeline, duo.phone, 17, 54, 1.5);
    bpSwap(timeline, duo, copy.bipo.captions[6], 2.3);       // a notificação aparece em 2,2 s
    timeline.to({}, { duration: 4.6 }, 0);
    return timeline;
  }

  function bipoClosing(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var content = add(scene, 'div', 'cover-closing');
    var brand = add(content, 'div', 'cover-brand');
    var logo = add(brand, 'img', '');
    logo.src = 'bipo-icon.png';
    logo.alt = '';
    add(brand, 'span', '', window.CONTENT.marks.bipo.name);
    add(content, 'p', 'cover-tagline', copy.bipo.tagline);
    var result = add(content, 'p', 'cover-result', copy.bipo.result);
    enter(timeline, result, 0.61, 6, 0.26);
    timeline.to({}, { duration: 1.4 }, 0);
    return timeline;
  }

  /* ---------- Givaways: tablet e celular lado a lado ----------
     Gravações reais: o site no ar (página inicial, catálogo de ferramentas, roleta) e o fluxo do
     sorteio do Instagram gravado na conta da própria Givaways. */
  var givawaysPoster = 'cover-assets/giv-fluxo-poster.jpg';

  // Fluxo completo do sorteio do Instagram na versão original do site, num vídeo contínuo, só no tablet.
  function gvFlow(scene, copy, still) {
    var duo = bpDuo(scene, copy, copy.givaways.captions[0], 'givaways');
    scene.classList.add('bp-solo');
    if (still) {
      var image = add(duo.pad, 'img', 'bp-clip');
      image.alt = '';
      image.src = givawaysPoster;
      return;
    }
    var timeline = gsap.timeline({ paused: true });
    var video = bpVideo(duo.pad, 'giv-fluxo');
    video.poster = givawaysPoster;
    bpPlay(timeline, video);
    // instantes de cada etapa dentro do vídeo
    [3.5, 8.7, 22.4, 27.7, 42.1, 47.6, 52.2].forEach(function (at, index) {
      bpSwap(timeline, duo, copy.givaways.captions[index + 1], at);
    });
    timeline.to({}, { duration: 56.5 }, 0);
    return timeline;
  }

  // Mural: os stories de quem sorteou com a Givaways vão preenchendo a tela enquanto a câmera recua.
  function gvWall(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    scene.classList.add('cover-scene-bipo', 'cover-scene-givaways');
    var COLS = 34, ROWS = 12, TW = 32, TH = 52, SHEET_COLS = 13, SHEET = 78;
    var wall = add(scene, 'div', 'gv-wall');
    var tiles = [], order = [];
    for (var row = 0; row < ROWS; row += 1) {
      for (var col = 0; col < COLS; col += 1) {
        var tile = add(wall, 'i', 'gv-tile');
        var pick = (row * 7 + col * 11 + ((row * col) % 5) * 3) % SHEET;   // espalha sem repetir vizinhos
        tile.style.left = col * TW + 'px';
        tile.style.top = row * TH + 'px';
        tile.style.backgroundPosition = (-(pick % SHEET_COLS) * TW) + 'px ' + (-Math.floor(pick / SHEET_COLS) * TH) + 'px';
        var dx = col - (COLS - 1) / 2, dy = (row - (ROWS - 1) / 2) * 1.6;
        order.push({ tile: tile, far: Math.sqrt(dx * dx + dy * dy) + ((row * 13 + col * 29) % 7) * 0.35 });
        tiles.push(tile);
      }
    }
    order.sort(function (a, b) { return a.far - b.far; });
    var scrim = add(scene, 'div', 'gv-scrim');
    var number = add(scrim, 'strong', '', copy.givaways.wall[0]);
    var line = add(scrim, 'span', '', copy.givaways.wall[1]);

    timeline.set(tiles, { opacity: 0, scale: 0.6 }, 0)
      .set(scrim, { opacity: 0 }, 0)
      .fromTo(wall, { scale: 2.1 }, { scale: 0.5, duration: 4.4, ease: 'power2.inOut' }, 0);
    order.forEach(function (item, index) {
      var at = 0.1 + 3.3 * Math.pow(index / order.length, 0.62);
      timeline.to(item.tile, { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out' }, at);
    });
    timeline.to(scrim, { opacity: 1, duration: 0.5 }, 3.5)
      .fromTo([number, line], { y: 8 }, { y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }, 3.5)
      .to({}, { duration: 6.6 }, 0);
    return timeline;
  }

  function gvClosing(scene, copy) {
    var timeline = gsap.timeline({ paused: true });
    var content = add(scene, 'div', 'cover-closing');
    var brand = add(content, 'div', 'cover-brand');
    var logo = add(brand, 'img', '');
    logo.src = window.CONTENT.marks.givaways.img;
    logo.alt = '';
    add(brand, 'span', '', window.CONTENT.marks.givaways.name);
    add(content, 'p', 'cover-tagline', copy.givaways.tagline);
    var result = add(content, 'p', 'cover-result', copy.givaways.result);
    enter(timeline, result, 0.61, 6, 0.26);
    timeline.to({}, { duration: 1.4 }, 0);
    return timeline;
  }

  // A duração de cada entrada inclui o tempo de leitura antes da próxima transição.
  var AGENZAI = [[talk, 4.6], [collection, 2.3], [reading, 2.1], [strategic, 7.4], [closing, 2.3]];
  var BIPO = [[bipoSend, 7.4], [bipoDub, 11.2], [bipoPoke, 4.6], [bipoClosing, 2.4]];
  var GIV = [[gvFlow, 56.5], [gvWall, 6.6], [gvClosing, 2.4]];
  var versions = { 1: AGENZAI.concat(BIPO, GIV), 2: AGENZAI, 3: BIPO, 4: GIV };
  var FADE_OUT = 0.26, FADE_IN = 0.34;   // transição suave entre planos: sai um, depois entra o outro

  function play(state, version) {
    stop(state);
    state.scenes.textContent = '';
    if (state.reduced) {
      var still = add(state.scenes, 'div', 'cover-scene');
      if (version === 4) gvFlow(still, state.copy, true);
      else closing(still, state.copy).progress(1).kill();
      return;
    }

    var movie = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1, repeatRefresh: true });
    var cuts = [];
    var at = 0;
    versions[version].forEach(function (entry) {
      var plan = entry[0];
      var scene = add(state.scenes, 'div', 'cover-scene cover-scene-' + plan.name);
      scene.style.opacity = 0;
      cuts.push({ time: at, scene: scene });
      var shot = plan(scene, state.copy, entry[2]);
      if (shot.duration()) {
        movie.add(shot.timeScale(shot.duration() / entry[1]).paused(false), at);
      } else {
        shot.kill();
      }
      at += entry[1];
    });

    // Transição em dois tempos: o plano atual some até o fundo do painel e só então o próximo aparece.
    // Assim um plano nunca fica visível por cima ou por baixo do outro.
    var scenes = cuts.map(function (item) { return item.scene; });
    movie.set(scenes, { opacity: 0 }, 0);
    cuts.forEach(function (item, index) {
      var enterAt = item.time;
      if (index > 0) {
        movie.to(cuts[index - 1].scene, { opacity: 0, duration: FADE_OUT, ease: 'power1.in' }, item.time);
        enterAt = item.time + FADE_OUT;
      }
      movie.fromTo(item.scene, { opacity: 0 }, {
        opacity: 1, duration: FADE_IN, ease: 'power1.out', immediateRender: false
      }, enterAt);
    });
    movie.to({}, { duration: at }, 0);
    state.movie = movie.play(0);
  }

  function stop(state) {
    Array.prototype.forEach.call(state.scenes.querySelectorAll('video'), function (video) { video.pause(); });
    if (!state.movie) return;
    state.movie.getChildren().forEach(function (animation) { animation.kill(); });
    state.movie.kill();
    state.movie = null;
  }

  function previews(state, version) {
    var picker = add(state.panel, 'div', 'cover-versions');
    picker.setAttribute('role', 'group');
    picker.setAttribute('aria-label', state.copy.previews);
    var buttons = state.copy.versionNames.map(function (names, index) {
      var number = index + 1;
      var button = add(picker, 'button', '', names[0]);
      button.type = 'button';
      button.setAttribute('aria-label', names[1]);
      button.title = names[1];
      button.setAttribute('aria-pressed', String(number === version));
      button.onclick = function () {
        if (mounted !== state) return;
        state.panel.setAttribute('data-cover-preview', number);
        buttons.forEach(function (item) {
          item.setAttribute('aria-pressed', String(item === button));
        });
        play(state, number);
      };
      return button;
    });
  }

  function mount(panel, options) {
    destroy();
    panel.textContent = '';
    var scenes = add(panel, 'div', 'cover-scenes');
    scenes.setAttribute('aria-hidden', 'true');
    var copy = window.CONTENT.cover;
    var version = /^[1234]$/.test(options.version) ? Number(options.version) : 1;
    var query = new URLSearchParams(window.location.search);
    mounted = {
      panel: panel, scenes: scenes, copy: copy[options.lang] || copy.pt,
      reduced: options.reduced, ariaHidden: panel.getAttribute('aria-hidden')
    };
    if (query.get('capas') === '') {
      panel.removeAttribute('aria-hidden');
      previews(mounted, version);
    }
    play(mounted, version);
  }

  function destroy() {
    if (!mounted) return;
    stop(mounted);
    if (mounted.ariaHidden !== null) mounted.panel.setAttribute('aria-hidden', mounted.ariaHidden);
    mounted.panel.textContent = '';
    mounted = null;
  }

  window.Cover = { mount: mount, destroy: destroy };
})();
