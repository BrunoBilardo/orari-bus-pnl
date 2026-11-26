(function () {
    'use strict';

    const SHARED = window.TPL_SHARED_DATA || {};
    const ROUTES = SHARED.routes || [];

    const state = {
        routeId: '',       // '' = vista multi-linea / home
        stopName: '',      // '' = nessuna fermata specifica selezionata
        destStop: '',      // fermata di arrivo selezionata nel calcolatore
        dir: 'andata',     // 'andata' | 'ritorno'
        searchStop: ''
    };

    /* =========================================================================
       UTILITY ORARI, STRINGHE, NORMALIZZAZIONE
       ========================================================================= */
    function escHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function normStr(str) {
        return String(str || '')
            .trim()
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, ' ');
    }

    function normStopExact(str) {
        return String(str || '').trim().toLowerCase().replace(/\s+/g, ' ');
    }

    function parseMinutes(timeStr) {
        const m = String(timeStr || '').trim().match(/^(\d{1,2}):(\d{2})$/);
        if (!m) return null;
        return Number(m[1]) * 60 + Number(m[2]);
    }

    function formatDuration(mins) {
        if (mins == null || mins < 0) return '—';
        if (mins < 60) return `${mins} min`;
        const h = Math.floor(mins / 60);
        const r = mins % 60;
        return r === 0 ? `${h}h` : `${h}h ${r} min`;
    }

    function formatCountdown(diffMins) {
        if (diffMins <= 0) return 'In partenza ora!';
        if (diffMins < 60) return `tra ${diffMins} min`;
        const h = Math.floor(diffMins / 60);
        const r = diffMins % 60;
        return r === 0 ? `tra ${h}h` : `tra ${h}h ${r} min`;
    }

    function getNowContext() {
        const now = new Date();
        return {
            isSunday: now.getDay() === 0,
            minutes: now.getHours() * 60 + now.getMinutes(),
            hhmm: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
        };
    }

    function getRouteUniqueStops(route) {
        const seen = new Map();
        ['andata', 'ritorno'].forEach(d => {
            (route[d]?.stops || []).forEach(s => {
                const clean = String(s.name || '').trim();
                const key = normStopExact(clean);
                if (clean && !seen.has(key)) seen.set(key, clean);
            });
        });
        return Array.from(seen.values());
    }

    function getAllIslandStops() {
        const seen = new Map();
        ROUTES.forEach(r => {
            getRouteUniqueStops(r).forEach(s => {
                const key = normStopExact(s);
                if (!seen.has(key)) seen.set(key, s);
            });
        });
        return Array.from(seen.values()).sort((a, b) => a.localeCompare(b, 'it'));
    }

    function findRouteMatch(query) {
        if (!query) return null;
        const nq = normStr(query);
        return ROUTES.find(r => normStr(r.id) === nq)
            || ROUTES.find(r => normStr(r.name) === nq)
            || ROUTES.find(r => normStr(r.id).includes(nq) || normStr(r.name).includes(nq))
            || null;
    }

    function findStopMatch(query, candidateStops) {
        if (!query) return '';
        const nq = normStr(query);
        const list = candidateStops || getAllIslandStops();
        return list.find(s => normStopExact(s) === normStopExact(query))
            || list.find(s => normStr(s) === nq)
            || list.find(s => normStr(s).includes(nq))
            || '';
    }

    function syncUrlParams() {
        try {
            const url = new URL(window.location.href);
            url.search = '';
            if (state.routeId) url.searchParams.set('linea', state.routeId);
            if (state.stopName) url.searchParams.set('fermata', state.stopName);
            if (state.routeId && state.dir) url.searchParams.set('dir', state.dir);
            if (state.destStop) url.searchParams.set('dest', state.destStop);
            window.history.replaceState(null, '', url.toString());
        } catch (_) {}
    }

    /* =========================================================================
       CALCOLO PASSAGGI & PERCORSI (PARTENZA -> ARRIVO)
       ========================================================================= */
    function getDeparturesAtStop(stopName, routeFilter = null) {
        const targetKey = normStr(stopName);
        if (!targetKey) return [];
        const targetRoutes = routeFilter ? [routeFilter] : ROUTES;
        const results = [];

        targetRoutes.forEach(route => {
            ['andata', 'ritorno'].forEach(dirKey => {
                const dirObj = route[dirKey];
                if (!dirObj) return;
                const stops = dirObj.stops || [];
                const stopIdx = stops.findIndex(s => normStr(s.name) === targetKey);
                if (stopIdx < 0) return;

                // Se è il capolinea finale della direzione (nessuna fermata successiva), non è una partenza utile
                const isLastStop = stopIdx === stops.length - 1;
                const stopObj = stops[stopIdx];
                const finalCapolinea = stops[stops.length - 1]?.name || '';

                (dirObj.trips || []).forEach((tripLabel, tIdx) => {
                    const rawTime = String(stopObj.times?.[tIdx] || '').trim();
                    const mins = parseMinutes(rawTime);
                    if (mins === null) return;

                    results.push({
                        routeId: route.id,
                        routeName: route.name,
                        legend: route.legend || '',
                        dirKey,
                        dirTitle: dirObj.title,
                        tripLabel,
                        tripIdx: tIdx,
                        stopIdx,
                        isTerminalArrival: isLastStop,
                        destinationCapolinea: finalCapolinea,
                        timeStr: rawTime,
                        minutes: mins
                    });
                });
            });
        });

        results.sort((a, b) => a.minutes - b.minutes);
        return results;
    }

    function getReachableDestinations(originStop, routeFilter = null) {
        const originKey = normStr(originStop);
        if (!originKey) return [];
        const targetRoutes = routeFilter ? [routeFilter] : ROUTES;
        const destMap = new Map();

        targetRoutes.forEach(route => {
            ['andata', 'ritorno'].forEach(dirKey => {
                const dirObj = route[dirKey];
                if (!dirObj) return;
                const stops = dirObj.stops || [];
                const origIdx = stops.findIndex(s => normStr(s.name) === originKey);
                if (origIdx < 0) return;
                const origObj = stops[origIdx];

                for (let j = origIdx + 1; j < stops.length; j++) {
                    const destObj = stops[j];
                    // Controlla che esista almeno una corsa che collega entrambe le fermate
                    const hasValidTrip = (dirObj.trips || []).some((_, tIdx) =>
                        parseMinutes(origObj.times?.[tIdx]) !== null &&
                        parseMinutes(destObj.times?.[tIdx]) !== null
                    );
                    if (hasValidTrip) {
                        const key = normStopExact(destObj.name);
                        if (!destMap.has(key)) destMap.set(key, destObj.name);
                    }
                }
            });
        });

        return Array.from(destMap.values());
    }

    function computeTripsBetween(originStop, destStop, routeFilter = null) {
        const origKey = normStr(originStop);
        const destKey = normStr(destStop);
        if (!origKey || !destKey || origKey === destKey) return [];

        const targetRoutes = routeFilter ? [routeFilter] : ROUTES;
        const trips = [];

        targetRoutes.forEach(route => {
            ['andata', 'ritorno'].forEach(dirKey => {
                const dirObj = route[dirKey];
                if (!dirObj) return;
                const stops = dirObj.stops || [];
                const origIdx = stops.findIndex(s => normStr(s.name) === origKey);
                const destIdx = stops.findIndex(s => normStr(s.name) === destKey);
                if (origIdx < 0 || destIdx < 0 || origIdx >= destIdx) return;

                const origObj = stops[origIdx];
                const destObj = stops[destIdx];

                (dirObj.trips || []).forEach((tripLabel, tIdx) => {
                    const depStr = String(origObj.times?.[tIdx] || '').trim();
                    const arrStr = String(destObj.times?.[tIdx] || '').trim();
                    const depMin = parseMinutes(depStr);
                    const arrMin = parseMinutes(arrStr);
                    if (depMin === null || arrMin === null) return;

                    let duration = arrMin - depMin;
                    if (duration < 0) duration += 24 * 60;

                    trips.push({
                        routeId: route.id,
                        routeName: route.name,
                        legend: route.legend || '',
                        dirKey,
                        dirTitle: dirObj.title,
                        tripLabel,
                        tripIdx: tIdx,
                        depStr,
                        arrStr,
                        depMin,
                        arrMin,
                        duration,
                        stopsCount: destIdx - origIdx
                    });
                });
            });
        });

        trips.sort((a, b) => a.depMin - b.depMin);
        return trips;
    }

    /* =========================================================================
       COMPONENTI UI CONDIVISI (HERO PROSSIMO BUS & CALCOLATORE PERCORSO)
       ========================================================================= */
    function renderNextBusHero(stopName, routeFilter = null) {
        const now = getNowContext();
        const allDeps = getDeparturesAtStop(stopName, routeFilter);
        // Preferisci partenze effettive (non solo arrivo capolinea), ma usa tutte se la fermata è solo capolinea finale
        const boardingDeps = allDeps.filter(d => !d.isTerminalArrival);
        const pool = boardingDeps.length ? boardingDeps : allDeps;

        const upcoming = now.isSunday ? pool : pool.filter(d => d.minutes >= now.minutes);
        const nextDep = upcoming[0] || pool[0] || null;
        const finishedToday = !now.isSunday && pool.length > 0 && upcoming.length === 0;

        const sundayHtml = now.isSunday
            ? `<div class="hero-sunday-banner">Oggi è domenica: il servizio feriale è attivo dal lunedì al sabato (escluso festivi). Qui sotto trovi le prime corse del prossimo giorno feriale.</div>`
            : '';

        let bodyHtml = '';
        if (!nextDep) {
            bodyHtml = `<div class="next-bus-box"><div>Nessun orario di passaggio disponibile per questa fermata.</div></div>`;
        } else {
            const diff = nextDep.minutes - now.minutes;
            let badgeHtml = '';
            if (now.isSunday) {
                badgeHtml = `<span class="countdown-badge">Prossimo feriale</span>`;
            } else if (finishedToday) {
                badgeHtml = `<span class="countdown-badge">Domani (corse finite oggi)</span>`;
            } else {
                badgeHtml = `<span class="countdown-badge ${diff <= 2 ? 'now' : ''}">${escHtml(formatCountdown(diff))}</span>`;
            }

            const dirInfo = nextDep.isTerminalArrival
                ? `Arrivo capolinea (${nextDep.dirTitle})`
                : `Direzione <strong>${escHtml(nextDep.destinationCapolinea)}</strong>`;

            const otherUpcoming = (finishedToday ? pool : upcoming).slice(1, 5);
            const otherHtml = otherUpcoming.length
                ? `<div class="next-other-row">
                     <span>Successivi:</span>
                     ${otherUpcoming.map(d => `<span class="mini-time-chip">${escHtml(d.timeStr)}${!routeFilter ? ` · ${escHtml(d.routeName.replace(/^Linea\s+Pantelleria\s*-\s*/i, ''))}` : ''}</span>`).join('')}
                   </div>`
                : '';

            bodyHtml = `
              <div class="next-bus-box">
                <div>
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                    <span class="next-bus-time">${escHtml(nextDep.timeStr)}</span>
                    ${badgeHtml}
                  </div>
                  <div class="next-bus-meta">
                    ${dirInfo} • Corsa n° <strong>${escHtml(nextDep.tripLabel)}</strong>
                    ${!routeFilter ? ` • <span>${escHtml(nextDep.routeName)}</span>` : ''}
                  </div>
                </div>
              </div>
              ${otherHtml}`;
        }

        return `
          <section class="hero-next" aria-label="Prossimo autobus in passaggio">
            <div class="hero-top">
              <div>
                <div class="hero-kicker">${finishedToday ? 'Servizio odierno concluso' : 'Prossimo passaggio stimato'}</div>
                <div class="hero-stop-title">${escHtml(stopName)}</div>
              </div>
              <span class="hero-route-pill">${routeFilter ? escHtml(routeFilter.name) : 'Tutte le linee in transito'}</span>
            </div>
            ${sundayHtml}
            ${bodyHtml}
          </section>`;
    }

    function renderTripPlannerCard(routeFilter = null) {
        const availableOrigins = routeFilter ? getRouteUniqueStops(routeFilter) : getAllIslandStops();
        let origin = state.stopName && availableOrigins.some(s => normStopExact(s) === normStopExact(state.stopName))
            ? state.stopName
            : (availableOrigins[0] || '');

        const reachableDests = getReachableDestinations(origin, routeFilter);
        if (state.destStop && !reachableDests.some(s => normStopExact(s) === normStopExact(state.destStop))) {
            state.destStop = '';
        }

        const originOpts = availableOrigins.map(s =>
            `<option value="${escHtml(s)}" ${normStopExact(s) === normStopExact(origin) ? 'selected' : ''}>${escHtml(s)}</option>`
        ).join('');

        const destOpts = `<option value="">— Scegli fermata di arrivo —</option>` + reachableDests.map(s =>
            `<option value="${escHtml(s)}" ${normStopExact(s) === normStopExact(state.destStop) ? 'selected' : ''}>${escHtml(s)}</option>`
        ).join('');

        let resultsHtml = '';
        if (origin && state.destStop) {
            const trips = computeTripsBetween(origin, state.destStop, routeFilter);
            const now = getNowContext();

            if (!trips.length) {
                resultsHtml = `<div class="disclaimer">Nessuna corsa diretta trovata da <strong>${escHtml(origin)}</strong> a <strong>${escHtml(state.destStop)}</strong>.</div>`;
            } else {
                const upcoming = now.isSunday ? trips : trips.filter(t => t.depMin >= now.minutes);
                const past = now.isSunday ? [] : trips.filter(t => t.depMin < now.minutes);

                const renderTripCard = (t, isNext, isPast) => {
                    const diff = t.depMin - now.minutes;
                    const badge = isNext && !now.isSunday
                        ? `<span class="badge badge-green">${escHtml(formatCountdown(diff))}</span>`
                        : (isPast ? `<span class="badge">Già partita</span>` : '');
                    const cls = isNext ? 'is-next' : (isPast ? 'is-past' : '');
                    return `
                      <div class="trip-card ${cls}">
                        <div>
                          <div class="trip-times">
                            <span>${escHtml(t.depStr)}</span>
                            <span class="trip-arrow">→</span>
                            <span>${escHtml(t.arrStr)}</span>
                            <span class="trip-duration">~${escHtml(formatDuration(t.duration))}</span>
                          </div>
                          <div class="trip-meta">
                            <strong>${escHtml(t.routeName)}</strong> • Corsa n° ${escHtml(t.tripLabel)} • ${t.stopsCount} ${t.stopsCount === 1 ? 'fermata' : 'fermate'}
                          </div>
                          ${t.legend ? `<div class="trip-meta" style="font-style:italic;">${escHtml(t.legend)}</div>` : ''}
                        </div>
                        <div>${badge}</div>
                      </div>`;
                };

                const upcomingHtml = upcoming.length
                    ? upcoming.map((t, idx) => renderTripCard(t, idx === 0, false)).join('')
                    : `<div class="badge badge-amber" style="align-self:flex-start;">Corse terminate per oggi — le corse di seguito riprendono domani feriale:</div>` +
                      trips.map(t => renderTripCard(t, false, false)).join('');

                const pastHtml = past.length && upcoming.length
                    ? `<details>
                         <summary>Mostra ${past.length} ${past.length === 1 ? 'corsa già partita' : 'corse già partite'} oggi</summary>
                         <div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">
                           ${past.map(t => renderTripCard(t, false, true)).join('')}
                         </div>
                       </details>`
                    : '';

                resultsHtml = `
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    ${upcomingHtml}
                    ${pastHtml}
                  </div>
                  <div class="disclaimer">Orari di partenza/arrivo e durata percorso sono stimati in base alla tabella ufficiale (lun–sab feriali) e possono subire lievi variazioni per traffico o fermate.</div>`;
            }
        } else {
            resultsHtml = `<div class="disclaimer">Seleziona la fermata di arrivo per calcolare automaticamente direzione, orario di partenza, arrivo e durata stimata del viaggio.</div>`;
        }

        return `
          <section class="card" aria-label="Calcola percorso">
            <div class="card-head">
              <h2 class="card-title">Calcola Percorso (Partenza → Arrivo)</h2>
              ${origin && state.destStop ? `<span class="badge badge-blue">Diretto</span>` : ''}
            </div>
            <div class="card-body">
              <div class="planner-grid">
                <div class="field">
                  <label class="field-label" for="planner-origin">Da (Partenza)</label>
                  <select id="planner-origin" class="select">${originOpts}</select>
                </div>
                <button type="button" class="btn-swap" id="btn-swap-stops" title="Inverti partenza e arrivo">⇅ Inverti</button>
                <div class="field">
                  <label class="field-label" for="planner-dest">A (Arrivo)</label>
                  <select id="planner-dest" class="select">${destOpts}</select>
                </div>
              </div>
              ${resultsHtml}
            </div>
          </section>`;
    }

    /* =========================================================================
       VISTE PRINCIPALI: 1) LINEA SINGOLA, 2) FERMATA MULTI-LINEA, 3) HOME
       ========================================================================= */
    function renderRouteDetailView(route) {
        // Scegli direzione intelligente se l'utente ha selezionato partenza + arrivo
        if (state.stopName && state.destStop) {
            const matchedTrips = computeTripsBetween(state.stopName, state.destStop, route);
            if (matchedTrips.length) {
                state.dir = matchedTrips[0].dirKey;
            }
        }

        const dirObj = route[state.dir] || route.andata;
        const now = getNowContext();
        const originKey = normStr(state.stopName);
        const destKey = normStr(state.destStop);

        // Trova indice della prossima corsa sulla fermata selezionata in questa direzione
        let nextTripIdx = -1;
        if (originKey && !now.isSunday) {
            const row = (dirObj.stops || []).find(s => normStr(s.name) === originKey);
            if (row) {
                let bestMin = Infinity;
                (dirObj.trips || []).forEach((_, idx) => {
                    const m = parseMinutes(row.times?.[idx]);
                    if (m !== null && m >= now.minutes && m < bestMin) {
                        bestMin = m;
                        nextTripIdx = idx;
                    }
                });
            }
        }

        const routeStops = getRouteUniqueStops(route);
        const stopOpts = `<option value="">— Tutte le fermate —</option>` + routeStops.map(s =>
            `<option value="${escHtml(s)}" ${normStopExact(s) === normStopExact(state.stopName) ? 'selected' : ''}>${escHtml(s)}</option>`
        ).join('');

        const headCols = (dirObj.trips || []).map(t => `<th>${escHtml(t)}</th>`).join('');
        const bodyRows = (dirObj.stops || []).map(stop => {
            const isOrig = originKey && normStr(stop.name) === originKey;
            const isDest = destKey && normStr(stop.name) === destKey;
            const rowCls = isOrig ? 'row-origin' : (isDest ? 'row-dest' : '');
            const tag = isOrig
                ? `<span class="tag-inline tag-seiqui">SEI QUI</span>`
                : (isDest ? `<span class="tag-inline tag-arrivo">ARRIVO</span>` : '');

            const cells = (dirObj.trips || []).map((_, idx) => {
                const val = String(stop.times?.[idx] || '').trim();
                if (!val) return `<td class="time-col time-empty">—</td>`;
                const isNextCell = isOrig && idx === nextTripIdx;
                return `<td class="time-col ${isNextCell ? 'cell-next-bus' : ''}" ${isNextCell ? 'title="Prossimo passaggio"' : ''}>${escHtml(val)}</td>`;
            }).join('');

            return `<tr class="${rowCls}">
              <td class="stop-col">${escHtml(stop.name)}${tag}</td>
              ${cells}
            </tr>`;
        }).join('');

        const heroHtml = state.stopName
            ? renderNextBusHero(state.stopName, route)
            : `<section class="hero-next">
                 <div class="hero-top">
                   <div>
                     <div class="hero-kicker">Linea Selezionata</div>
                     <div class="hero-stop-title">${escHtml(route.name)}</div>
                   </div>
                 </div>
                 <div class="field">
                   <label class="field-label" for="hero-stop-picker" style="color:#e2e8f0;">Seleziona la tua fermata per vedere il prossimo bus in arrivo:</label>
                   <select id="hero-stop-picker" class="select">${stopOpts}</select>
                 </div>
               </section>`;

        return `
          ${heroHtml}
          ${renderTripPlannerCard(route)}
          <section class="card" aria-label="Tabella orari completa">
            <div class="card-head">
              <h2 class="card-title">Tabella Orari Completa</h2>
              <div style="display:flex;align-items:center;gap:6px;">
                <label for="table-stop-select" style="font-size:12px;font-weight:700;color:var(--muted);">Fermata:</label>
                <select id="table-stop-select" class="select" style="width:auto;padding:5px 9px;font-size:12.5px;">${stopOpts}</select>
              </div>
            </div>
            <div class="card-body">
              <div class="dir-tabs">
                <button type="button" class="dir-tab ${state.dir === 'andata' ? 'active' : ''}" data-dir="andata">${escHtml(route.andata.title)}</button>
                <button type="button" class="dir-tab ${state.dir === 'ritorno' ? 'active' : ''}" data-dir="ritorno">${escHtml(route.ritorno.title)}</button>
              </div>
              <div class="tt-scroll">
                <table class="m-table">
                  <thead>
                    <tr>
                      <th class="stop-col">${escHtml(dirObj.tripLabel || 'Corsa n°')}</th>
                      ${headCols}
                    </tr>
                  </thead>
                  <tbody>${bodyRows}</tbody>
                </table>
              </div>
              ${route.legend ? `<div class="disclaimer"><strong>Legenda:</strong> ${escHtml(route.legend)}</div>` : ''}
            </div>
          </section>`;
    }

    function renderMultiStopView(stopName) {
        const now = getNowContext();
        const deps = getDeparturesAtStop(stopName, null);
        const boarding = deps.filter(d => !d.isTerminalArrival);
        const pool = boarding.length ? boarding : deps;
        const upcoming = now.isSunday ? pool : pool.filter(d => d.minutes >= now.minutes);
        const listToShow = upcoming.length ? upcoming : pool;

        const matchingRoutes = ROUTES.filter(r =>
            getRouteUniqueStops(r).some(s => normStopExact(s) === normStopExact(stopName))
        );

        const depsHtml = listToShow.slice(0, 12).map((d, idx) => {
            const diff = d.minutes - now.minutes;
            const badge = (!now.isSunday && upcoming.length)
                ? `<span class="badge ${idx === 0 ? 'badge-green' : 'badge-blue'}">${escHtml(formatCountdown(diff))}</span>`
                : '';
            return `
              <div class="dep-row ${idx === 0 && !now.isSunday && upcoming.length ? 'is-first' : ''}" data-open-route="${escHtml(d.routeId)}" data-open-dir="${escHtml(d.dirKey)}">
                <div style="display:flex;align-items:center;gap:12px;">
                  <div class="dep-time">${escHtml(d.timeStr)}</div>
                  <div>
                    <div style="font-weight:800;font-size:13.5px;color:var(--blue);">${escHtml(d.routeName)}</div>
                    <div style="font-size:12px;color:var(--muted);">Direzione ${escHtml(d.destinationCapolinea)} • Corsa n° ${escHtml(d.tripLabel)}</div>
                  </div>
                </div>
                <div>${badge}</div>
              </div>`;
        }).join('');

        return `
          ${renderNextBusHero(stopName, null)}
          ${renderTripPlannerCard(null)}
          <section class="card">
            <div class="card-head">
              <h2 class="card-title">Prossime Partenze da ${escHtml(stopName)}</h2>
              <span class="badge badge-blue">${matchingRoutes.length} ${matchingRoutes.length === 1 ? 'linea' : 'linee'}</span>
            </div>
            <div class="card-body">
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${depsHtml || '<div class="disclaimer">Nessuna partenza trovata per questa fermata.</div>'}
              </div>
              <div class="disclaimer">Tocca una corsa per aprire la tabella orari completa di quella linea.</div>
            </div>
          </section>
          <section class="card">
            <div class="card-head">
              <h2 class="card-title">Linee che passano da ${escHtml(stopName)}</h2>
            </div>
            <div class="card-body">
              <div class="routes-grid">
                ${matchingRoutes.map(r => `
                  <button type="button" class="route-card-btn" data-open-route="${escHtml(r.id)}">
                    <div class="route-card-title">${escHtml(r.name)}</div>
                    <div class="route-card-sub">${r.andata.trips.length} corse Andata • ${r.ritorno.trips.length} corse Ritorno</div>
                  </button>`).join('')}
              </div>
            </div>
          </section>`;
    }

    function renderHomeView() {
        const allStops = getAllIslandStops();
        const filter = normStr(state.searchStop);
        const filteredStops = allStops.filter(s => !filter || normStr(s).includes(filter));

        return `
          <section class="hero-next">
            <div class="hero-top">
              <div>
                <div class="hero-kicker">Trasporto Pubblico Locale • Pantelleria</div>
                <div class="hero-stop-title">Dove vuoi andare?</div>
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="home-stop-select" style="color:#e2e8f0;">Scegli la tua fermata per vedere subito i prossimi autobus:</label>
              <select id="home-stop-select" class="select">
                <option value="">— Seleziona una fermata —</option>
                ${filteredStops.map(s => `<option value="${escHtml(s)}">${escHtml(s)}</option>`).join('')}
              </select>
            </div>
          </section>
          ${renderTripPlannerCard(null)}
          <section class="card">
            <div class="card-head">
              <h2 class="card-title">Tutte le Linee Bus</h2>
              <span class="badge badge-blue">${ROUTES.length} linee attive</span>
            </div>
            <div class="card-body">
              <div class="routes-grid">
                ${ROUTES.map(r => `
                  <button type="button" class="route-card-btn" data-open-route="${escHtml(r.id)}">
                    <div class="route-card-title">${escHtml(r.name)}</div>
                    <div class="route-card-sub">${r.andata.stops.length} fermate • ${r.andata.trips.length} corse A / ${r.ritorno.trips.length} corse R</div>
                  </button>`).join('')}
              </div>
            </div>
          </section>`;
    }

    /* =========================================================================
       RENDER PRINCIPALE & EVENTI
       ========================================================================= */
    function render() {
        const now = getNowContext();
        document.getElementById('m-clock-text').textContent = now.hhmm;

        const activeRoute = state.routeId ? ROUTES.find(r => r.id === state.routeId) : null;
        const btnHome = document.getElementById('btn-m-home');
        btnHome.style.display = (activeRoute || state.stopName) ? 'inline-flex' : 'none';

        const root = document.getElementById('m-app-root');
        if (activeRoute) {
            root.innerHTML = renderRouteDetailView(activeRoute);
        } else if (state.stopName) {
            root.innerHTML = renderMultiStopView(state.stopName);
        } else {
            root.innerHTML = renderHomeView();
        }

        bindDynamicEvents(activeRoute);
    }

    function bindDynamicEvents(activeRoute) {
        const originSel = document.getElementById('planner-origin');
        const destSel = document.getElementById('planner-dest');
        const swapBtn = document.getElementById('btn-swap-stops');

        if (originSel) {
            originSel.addEventListener('change', (e) => {
                state.stopName = e.target.value;
                syncUrlParams();
                render();
            });
        }

        if (destSel) {
            destSel.addEventListener('change', (e) => {
                if (!state.stopName && originSel?.value) state.stopName = originSel.value;
                state.destStop = e.target.value;
                syncUrlParams();
                render();
            });
        }

        if (swapBtn) {
            swapBtn.addEventListener('click', () => {
                if (!state.stopName && !state.destStop) return;
                const oldOrig = originSel?.value || state.stopName;
                const oldDest = state.destStop;
                if (!oldDest) return;
                state.stopName = oldDest;
                state.destStop = oldOrig;
                syncUrlParams();
                render();
            });
        }

        const heroPicker = document.getElementById('hero-stop-picker');
        if (heroPicker) {
            heroPicker.addEventListener('change', (e) => {
                state.stopName = e.target.value;
                syncUrlParams();
                render();
            });
        }

        const tableStopSel = document.getElementById('table-stop-select');
        if (tableStopSel) {
            tableStopSel.addEventListener('change', (e) => {
                state.stopName = e.target.value;
                syncUrlParams();
                render();
            });
        }

        document.querySelectorAll('.dir-tab').forEach(btn => {
            btn.addEventListener('click', () => {
                state.dir = btn.dataset.dir === 'ritorno' ? 'ritorno' : 'andata';
                syncUrlParams();
                render();
            });
        });

        const homeStopSel = document.getElementById('home-stop-select');
        if (homeStopSel) {
            homeStopSel.addEventListener('change', (e) => {
                if (!e.target.value) return;
                state.stopName = e.target.value;
                state.routeId = '';
                state.destStop = '';
                syncUrlParams();
                render();
            });
        }

        document.querySelectorAll('[data-open-route]').forEach(el => {
            el.addEventListener('click', () => {
                state.routeId = el.getAttribute('data-open-route') || '';
                const d = el.getAttribute('data-open-dir');
                if (d === 'andata' || d === 'ritorno') state.dir = d;
                else if (activeRoute === null && state.stopName) {
                    const r = ROUTES.find(x => x.id === state.routeId);
                    if (r) {
                        const inA = (r.andata?.stops || []).some(s => normStopExact(s.name) === normStopExact(state.stopName));
                        const inR = (r.ritorno?.stops || []).some(s => normStopExact(s.name) === normStopExact(state.stopName));
                        state.dir = inA ? 'andata' : (inR ? 'ritorno' : 'andata');
                    }
                }
                syncUrlParams();
                render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }

    function initFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const qLine = params.get('linea') || params.get('line') || params.get('route') || '';
        const qStop = params.get('fermata') || params.get('stop') || '';
        const qDir = params.get('dir') || '';
        const qDest = params.get('dest') || '';

        const matchedRoute = findRouteMatch(qLine);
        if (matchedRoute) {
            state.routeId = matchedRoute.id;
            const rStops = getRouteUniqueStops(matchedRoute);
            state.stopName = findStopMatch(qStop, rStops);
            state.destStop = findStopMatch(qDest, rStops);
            if (qDir === 'ritorno') state.dir = 'ritorno';
            else if (qDir === 'andata') state.dir = 'andata';
            else if (state.stopName) {
                const inA = (matchedRoute.andata?.stops || []).some(s => normStopExact(s.name) === normStopExact(state.stopName));
                const inR = (matchedRoute.ritorno?.stops || []).some(s => normStopExact(s.name) === normStopExact(state.stopName));
                if (!inA && inR) state.dir = 'ritorno';
            }
        } else {
            state.routeId = '';
            state.stopName = findStopMatch(qStop, getAllIslandStops());
            state.destStop = findStopMatch(qDest, getAllIslandStops());
        }
    }

    function init() {
        const logoSlot = document.getElementById('m-logo-slot');
        if (logoSlot && SHARED.mtbSvg) logoSlot.innerHTML = SHARED.mtbSvg;
        if (SHARED.defaultQrUrl) {
            const cLink = document.getElementById('m-comune-link');
            if (cLink) cLink.href = SHARED.defaultQrUrl;
        }

        document.getElementById('btn-m-home').addEventListener('click', () => {
            state.routeId = '';
            state.stopName = '';
            state.destStop = '';
            syncUrlParams();
            render();
        });

        initFromUrl();
        render();

        // Aggiorna countdown e orologio ogni 30 secondi
        setInterval(render, 30000);
    }

    window.addEventListener('DOMContentLoaded', init);
})();
