(function () {
    'use strict';

    /* =========================================================================
       1. LOGO VETTORIALE FEDELE MARSALA TRAVEL BUS (MTB)
       ========================================================================= */
    const DEFAULT_MTB_SVG = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 370 138" role="img" aria-label="Logo Marsala Travel Bus MTB">
    <path d="M 27 24 L 18 28 L 10 47 L 15 49 L 23 32 L 30 29 Z" fill="#4A4D50"/>
    <path d="M 10 120 C 7 110 8 76 17 44 C 24 22 39 14 58 14 C 95 14 150 31 218 51 C 266 65 304 71 329 64 C 349 58 361 42 364 11 C 365 8 367 8 366 12 C 363 47 351 64 328 70 C 299 78 260 71 212 58 C 160 44 123 33 102 35 C 84 37 73 48 68 65 L 55 104 C 52 114 45 119 34 119 L 17 117 C 13 116 12 118 14 121 C 24 126 42 126 57 123 C 62 122 65 119 67 115 L 62 125 C 44 131 20 131 10 120 Z" fill="#4A4D50"/>
    <path d="M 22 46 C 28 28 40 21 56 21 C 69 21 75 26 73 36 L 56 97 C 53 107 47 111 36 111 L 19 109 C 14 108 13 104 14 96 C 15 79 18 60 22 46 Z" fill="#FFFFFF"/>
    <g fill="#E8A81E">
      <polygon points="88,52 90.4,57.2 96,57.8 91.8,61.6 93,67.2 88,64.3 83,67.2 84.2,61.6 80,57.8 85.6,57.2"/>
      <polygon points="101,41 102.9,45.2 107.5,45.7 104.1,48.8 105,53.3 101,51 97,53.3 97.9,48.8 94.5,45.7 99.1,45.2"/>
      <polygon points="116,35 117.7,38.7 121.7,39.1 118.7,41.8 119.5,45.8 116,43.8 112.5,45.8 113.3,41.8 110.3,39.1 114.3,38.7"/>
      <polygon points="131,37 132.4,40 135.7,40.4 133.2,42.6 133.9,45.8 131,44.2 128.1,45.8 128.8,42.6 126.3,40.4 129.6,40"/>
      <polygon points="143,41 144.1,43.4 146.7,43.7 144.8,45.5 145.3,48.1 143,46.8 140.7,48.1 141.2,45.5 139.3,43.7 141.9,43.4"/>
    </g>
    <path d="M 73 98 C 138 80 218 75 299 81 C 228 92 146 104 65 119 Z" fill="#E8A81E"/>
    <path d="M 65 122 C 146 107 224 94 295 83 L 280 87 C 214 98 142 111 66 125 Z" fill="#343A40"/>
    <g fill="none" stroke="#343A40" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 107 69 C 102 68 101 61 106 57 C 112 53 119 56 116 66 L 106 94 M 114 68 C 118 57 129 55 129 65 L 122 89 M 127 68 C 132 57 142 56 141 66 L 135 88 C 134 92 138 93 142 89"/>
      <path d="M 146 61 C 151 54 166 54 176 58 C 181 60 183 56 181 54"/>
      <path d="M 164 57 L 154 91 C 152 96 146 97 143 93"/>
      <path d="M 178 60 L 169 91"/>
      <path d="M 173 61 C 180 54 195 55 194 65 C 193 72 183 75 176 75 C 185 75 193 79 190 88 C 187 95 174 96 168 92"/>
    </g>
    <g fill="none" stroke="#4A4D50" stroke-linecap="round">
      <path d="M 102 126 C 95 120 100 110 115 108 C 130 106 142 112 140 120 C 138 128 121 132 108 129" stroke-width="4"/>
      <path d="M 109 124 C 106 120 109 115 117 114 C 125 113 132 116 131 120 C 130 124 121 126 113 125" stroke-width="2.2"/>
    </g>
  </svg>`.trim();

    /* =========================================================================
       2. DATI PRECARICATI UFFICIALI (14 SETTEMBRE 2026) & PRESET DI STILE
       ========================================================================= */
    const STORAGE_KEY = 'mtb_pantelleria_v1';
    const DEFAULT_QR_URL = 'https://pantelleria.comune.digital/trasporti-dal-15-giugno';

    const STYLE_PRESETS = {
        minimal: {
            id: 'minimal',
            name: 'Minimale PDF (Default)',
            desc: 'Fedele al PDF ufficiale, pulito ed evidenziatore morbido',
            fontFamily: 'Arial, Helvetica, sans-serif',
            tableFontSize: 11.5,
            cellPaddingY: 4,
            borderWidth: 1,
            qrSize: 68,
            sheetScale: 100,
            headerBg: '#f3f4f6',
            headerText: '#111111',
            cellBg: '#ffffff',
            cellText: '#111111',
            stopColBg: '#ffffff',
            stopColText: '#111111',
            emptyCellText: '#9ca3af',
            borderColor: '#222222',
            zebraBg: '#f8fafc',
            zebraEnabled: false,
            highlightBg: '#fef08a',
            highlightText: '#111111',
            highlightBorder: '#d97706',
            showSeiQui: true,
            boldHighlightTimes: true,
            tabularNums: true,
            bwMode: false,
            bannerPalette: {
                bgColor: '#fef9c3',
                borderColor: '#d97706',
                labelColor: '#78350f',
                stopNameColor: '#111111',
                validityColor: '#374151',
                tagBg: '#d97706',
                tagTextColor: '#ffffff'
            }
        },
        corporate: {
            id: 'corporate',
            name: 'MTB Corporate',
            desc: 'Antracite #374151 & accenti Oro MTB #EAB308',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            tableFontSize: 11.5,
            cellPaddingY: 4.5,
            borderWidth: 1,
            qrSize: 70,
            sheetScale: 100,
            headerBg: '#374151',
            headerText: '#ffffff',
            cellBg: '#ffffff',
            cellText: '#111827',
            stopColBg: '#f8fafc',
            stopColText: '#0f172a',
            emptyCellText: '#9ca3af',
            borderColor: '#4b5563',
            zebraBg: '#f3f4f6',
            zebraEnabled: true,
            highlightBg: '#fde047',
            highlightText: '#111827',
            highlightBorder: '#ca8a04',
            showSeiQui: true,
            boldHighlightTimes: true,
            tabularNums: true,
            bwMode: false,
            bannerPalette: {
                bgColor: '#fef3c7',
                borderColor: '#ca8a04',
                labelColor: '#713f12',
                stopNameColor: '#111827',
                validityColor: '#374151',
                tagBg: '#374151',
                tagTextColor: '#fef08a'
            }
        },
        mare: {
            id: 'mare',
            name: 'Pantelleria Mare',
            desc: 'Blu istituzionale mediterraneo & azzurro cielo',
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            tableFontSize: 11.5,
            cellPaddingY: 4.5,
            borderWidth: 1,
            qrSize: 70,
            sheetScale: 100,
            headerBg: '#0f4c81',
            headerText: '#ffffff',
            cellBg: '#ffffff',
            cellText: '#0f172a',
            stopColBg: '#f0f9ff',
            stopColText: '#0c4a6e',
            emptyCellText: '#94a3b8',
            borderColor: '#1e3a5f',
            zebraBg: '#f0f9ff',
            zebraEnabled: true,
            highlightBg: '#fde047',
            highlightText: '#0c4a6e',
            highlightBorder: '#0284c7',
            showSeiQui: true,
            boldHighlightTimes: true,
            tabularNums: true,
            bwMode: false,
            bannerPalette: {
                bgColor: '#e0f2fe',
                borderColor: '#0284c7',
                labelColor: '#0369a1',
                stopNameColor: '#0c4a6e',
                validityColor: '#1e3a5f',
                tagBg: '#0f4c81',
                tagTextColor: '#ffffff'
            }
        },
        bw: {
            id: 'bw',
            name: 'B/N Risparmio Toner',
            desc: 'Ottimizzato per laser bianco/nero ad alto contrasto',
            fontFamily: 'Verdana, Geneva, sans-serif',
            tableFontSize: 11,
            cellPaddingY: 4.5,
            borderWidth: 1,
            qrSize: 68,
            sheetScale: 100,
            headerBg: '#ffffff',
            headerText: '#000000',
            cellBg: '#ffffff',
            cellText: '#000000',
            stopColBg: '#ffffff',
            stopColText: '#000000',
            emptyCellText: '#6b7280',
            borderColor: '#000000',
            zebraBg: '#f3f4f6',
            zebraEnabled: false,
            highlightBg: '#e5e7eb',
            highlightText: '#000000',
            highlightBorder: '#000000',
            showSeiQui: true,
            boldHighlightTimes: true,
            tabularNums: true,
            bwMode: true,
            bannerPalette: {
                bgColor: '#f3f4f6',
                borderColor: '#000000',
                labelColor: '#000000',
                stopNameColor: '#000000',
                validityColor: '#111111',
                tagBg: '#000000',
                tagTextColor: '#ffffff'
            }
        }
    };

    function getDefaultHeaderBlocks() {
        return [
            {
                id: 'blk-logo-mtb',
                type: 'image',
                label: 'Logo Aziendale MTB',
                zone: 'left',
                visible: true,
                isDefaultMtb: true,
                dataUrl: '',
                height: 52,
                maxWidth: 240,
                caption: '',
                captionSize: 8.5,
                captionColor: '#374151'
            },
            {
                id: 'blk-company',
                type: 'company',
                label: 'Dati Aziendali',
                zone: 'left',
                visible: true,
                align: 'left',
                fontSize: 9.5,
                textColor: '#222222',
                companyName: 'Marsala Travel Bus s.r.l.',
                address: 'Via Pascasino, 45 - 91025 - Marsala',
                piva: 'P.iva 02490390818',
                certs: 'ISO 9001 • SNAS • Reg. No. 1560-014',
                opSite: 'Sede Operativa: Punta Croce - Autoparco Comunale - Pantelleria',
                website: 'www.marsalatravelbus.it',
                contacts: ''
            },
            {
                id: 'blk-title',
                type: 'title',
                label: 'Titolo Principale',
                zone: 'right',
                visible: true,
                align: 'right',
                titleSize: 18,
                titleColor: '#111111',
                subColor: '#374151',
                mainTitle: 'Servizio Trasporto Pubblico Locale',
                subtitle: '',
                validity: ''
            }
        ];
    }

    function getDefaultHeader() {
        return {
            borderBottom: true,
            zoneStacking: { left: 'row', center: 'column', right: 'row' },
            blocks: getDefaultHeaderBlocks()
        };
    }

    function getDefaultBanner() {
        return {
            show: true,
            showOnFullboard: true,
            layout: 'split',
            order: ['label', 'stopName', 'validity', 'tag'],
            fontFamily: 'inherit',
            bgColor: '#fef9c3',
            borderColor: '#d97706',
            borderWidth: 1.5,
            accentLeftWidth: 5,
            borderRadius: 5,
            paddingY: 8,
            paddingX: 14,
            showLabel: true,
            labelText: 'FERMATA',
            labelSize: 9.5,
            labelColor: '#78350f',
            labelBold: true,
            labelUppercase: true,
            showStopName: true,
            stopNamePrefix: '',
            stopNameSize: 17,
            stopNameColor: '#111111',
            stopNameBold: true,
            stopNameUppercase: false,
            showValidity: true,
            validityText: 'Orario linee in vigore dal 14 settembre 2026 dal lunedì al sabato escluso i festivi',
            validitySize: 10.5,
            validityColor: '#374151',
            validityBold: false,
            validityItalic: true,
            showTag: true,
            tagCustomText: '',
            tagSize: 10,
            tagBg: '#d97706',
            tagTextColor: '#ffffff'
        };
    }

    function getDefaultFooter() {
        return {
            showSignature: true,
            sigBrand: 'MTB',
            sigTitle: "Il Direttore d'Esercizio",
            sigName: 'Basile Giuseppe Patrik',
            showQrCode: true,
            qrPosition: 'left',
            qrTextLayout: 'side',
            qrShowUrl: true,
            qrText: "Scansiona il QR Code per consultare l'app del Comune di Pantelleria e gli orari aggiornati",
            qrTextFont: 'inherit',
            qrTextSize: 10,
            qrTextColor: '#111111',
            qrUrlColor: '#4b5563',
            qrTextWeight: '700',
            qrTextItalic: false,
            qrTextAlign: 'auto'
        };
    }

    function cloneStylePreset(presetId) {
        const p = STYLE_PRESETS[presetId] || STYLE_PRESETS.minimal;
        const copy = { ...p };
        delete copy.bannerPalette;
        return copy;
    }

    function getDefaultData() {
        return {
            version: 2,
            header: getDefaultHeader(),
            banner: getDefaultBanner(),
            footer: getDefaultFooter(),
            qr: {
                globalUrl: DEFAULT_QR_URL,
                stopUrls: {}
            },
            style: cloneStylePreset('minimal'),
            routes: [
                {
                    id: 'linea-rekale',
                    name: 'Linea Pantelleria - Rekale',
                    legend: '° Ingresso Piazza Grazia  |  °° Transito via Kazzen',
                    qrUrl: '',
                    andata: {
                        title: 'Linea Pantelleria - Rekale',
                        tripLabel: 'Corsa Andata n°',
                        trips: ['1', '2', '3°°', '4', '5°', '6', '7'],
                        stops: [
                            { name: 'Capolinea Pantelleria', times: ['06:25', '07:45', '11:40', '13:05', '14:10', '16:40', '19:15'] },
                            { name: 'Mursia', times: ['06:30', '07:50', '', '13:10', '14:15', '16:45', '19:20'] },
                            { name: 'Sesi', times: ['06:32', '07:52', '', '13:12', '14:17', '16:47', '19:22'] },
                            { name: 'Punta Fram', times: ['06:33', '07:53', '', '13:13', '14:18', '16:48', '19:23'] },
                            { name: 'Suvaki', times: ['06:34', '07:54', '', '13:14', '14:19', '16:49', '19:24'] },
                            { name: 'Via Kazzen', times: ['', '', '11:42', '', '', '', ''] },
                            { name: 'Dakalè', times: ['', '', '11:47', '', '', '', ''] },
                            { name: 'Piazza Grazia', times: ['', '', '11:52', '', '14:22', '', ''] },
                            { name: 'Grotta di Sateria', times: ['06:40', '08:00', '11:55', '13:20', '14:25', '16:55', '19:30'] },
                            { name: 'Bivio Porto di Scauri', times: ['06:45', '08:05', '12:00', '13:25', '14:30', '17:00', '19:35'] },
                            { name: 'Scauri', times: ['06:47', '08:07', '12:02', '13:27', '14:32', '17:02', '19:37'] },
                            { name: 'Capolinea Rekale', times: ['06:55', '08:15', '12:10', '13:35', '14:40', '17:10', '19:45'] }
                        ]
                    },
                    ritorno: {
                        title: 'Linea Rekale - Pantelleria',
                        tripLabel: 'Corsa Ritorno n°',
                        trips: ['1°', '2', '3', '4', '5', '6°', '7'],
                        stops: [
                            { name: 'Capolinea Rekale', times: ['07:00', '08:20', '12:15', '13:35', '14:45', '17:15', '19:50'] },
                            { name: 'Scauri', times: ['07:08', '08:25', '12:20', '13:40', '14:53', '17:23', '19:58'] },
                            { name: 'Bivio Porto di Scauri', times: ['07:10', '08:30', '12:25', '13:45', '14:55', '17:25', '20:00'] },
                            { name: 'Grotta di Sateria', times: ['07:14', '08:34', '12:29', '13:49', '14:59', '17:29', '20:04'] },
                            { name: 'Piazza Grazia', times: ['07:20', '', '', '', '', '17:35', ''] },
                            { name: 'Dakalè', times: ['', '', '', '', '', '', ''] },
                            { name: 'Via Kazzen', times: ['', '', '', '', '', '', ''] },
                            { name: 'Suvaki', times: ['07:26', '08:38', '12:33', '13:53', '15:03', '17:41', '20:08'] },
                            { name: 'Punta Fram', times: ['07:28', '08:40', '12:35', '13:55', '15:05', '17:43', '20:10'] },
                            { name: 'Sesi', times: ['07:29', '08:43', '12:38', '13:58', '15:08', '17:44', '20:13'] },
                            { name: 'Mursia', times: ['07:30', '08:45', '12:40', '14:00', '15:10', '17:45', '20:15'] },
                            { name: 'Capolinea Pantelleria', times: ['07:35', '08:50', '12:45', '14:05', '15:15', '17:50', '20:20'] }
                        ]
                    }
                },
                {
                    id: 'linea-bugeber',
                    name: 'Linea Pantelleria - Bugeber',
                    legend: '',
                    qrUrl: '',
                    andata: {
                        title: 'Linea Pantelleria - Bugeber',
                        tripLabel: 'Corsa Andata n°',
                        trips: ['1', '2'],
                        stops: [
                            { name: 'Capolinea Pantelleria', times: ['07:40', '13:05'] },
                            { name: 'Bue Marino', times: ['07:42', '13:07'] },
                            { name: 'Punta Karuscia', times: ['07:45', '13:10'] },
                            { name: 'Campobello', times: ['07:50', '13:15'] },
                            { name: 'Bivio Lago di Venere', times: ['07:52', '13:17'] },
                            { name: 'Capolinea Bugeber', times: ['08:05', '13:30'] }
                        ]
                    },
                    ritorno: {
                        title: 'Linea Bugeber - Pantelleria',
                        tripLabel: 'Corsa Ritorno n°',
                        trips: ['1', '2'],
                        stops: [
                            { name: 'Capolinea Bugeber', times: ['08:05', '13:30'] },
                            { name: 'Bivio Lago di Venere', times: ['08:13', '13:43'] },
                            { name: 'Campobello', times: ['08:18', '13:48'] },
                            { name: 'Punta Karuscia', times: ['08:20', '13:50'] },
                            { name: 'Bue Marino', times: ['08:23', '13:53'] },
                            { name: 'Capolinea Pantelleria', times: ['08:25', '13:55'] }
                        ]
                    }
                },
                {
                    id: 'linea-tracino',
                    name: 'Linea Pantelleria - Tracino',
                    legend: '',
                    qrUrl: '',
                    andata: {
                        title: 'Linea Pantelleria - Tracino',
                        tripLabel: 'Corsa Andata n°',
                        trips: ['1', '2', '3', '4', '5', '6', '7'],
                        stops: [
                            { name: 'Capolinea Pantelleria', times: ['06:35', '07:45', '11:40', '13:05', '14:10', '16:40', '19:15'] },
                            { name: 'Bue Marino', times: ['06:37', '07:47', '11:42', '13:07', '14:12', '16:42', '19:17'] },
                            { name: 'Punta Karuscia', times: ['06:40', '07:50', '11:45', '13:10', '14:15', '16:45', '19:20'] },
                            { name: 'Campobello', times: ['06:43', '07:53', '11:48', '13:13', '14:18', '16:48', '19:23'] },
                            { name: 'Bivio Lago di Venere', times: ['06:45', '07:55', '11:50', '13:15', '14:20', '16:50', '19:25'] },
                            { name: 'Kattibuale', times: ['06:47', '07:57', '11:52', '13:17', '14:22', '16:52', '19:27'] },
                            { name: 'Punta Spadillo', times: ['06:50', '08:00', '11:55', '13:20', '14:25', '16:55', '19:30'] },
                            { name: 'Bivio Kamma Gadir', times: ['06:55', '08:05', '12:00', '13:25', '14:30', '17:00', '19:35'] },
                            { name: 'Kamma', times: ['06:57', '08:07', '12:02', '13:27', '14:32', '17:02', '19:37'] },
                            { name: 'Capolinea Tracino', times: ['07:05', '08:15', '12:10', '13:35', '14:40', '17:10', '19:45'] }
                        ]
                    },
                    ritorno: {
                        title: 'Linea Tracino - Pantelleria',
                        tripLabel: 'Corsa Ritorno n°',
                        trips: ['1', '2', '3', '4', '5', '6', '7'],
                        stops: [
                            { name: 'Capolinea Tracino', times: ['07:10', '08:20', '12:15', '13:35', '14:45', '17:15', '19:50'] },
                            { name: 'Kamma', times: ['07:15', '08:25', '12:20', '13:40', '14:50', '17:20', '19:55'] },
                            { name: 'Bivio Kamma Gadir', times: ['07:20', '08:30', '12:25', '13:45', '14:55', '17:25', '20:00'] },
                            { name: 'Punta Spadillo', times: ['07:25', '08:35', '12:30', '13:50', '15:00', '17:30', '20:05'] },
                            { name: 'Kattibuale', times: ['07:28', '08:38', '12:33', '13:53', '15:03', '17:33', '20:08'] },
                            { name: 'Bivio Lago di Venere', times: ['07:30', '08:40', '12:35', '13:55', '15:05', '17:35', '20:10'] },
                            { name: 'Campobello', times: ['07:32', '08:42', '12:37', '13:57', '15:07', '17:37', '20:12'] },
                            { name: 'Punta Karuscia', times: ['07:35', '08:45', '12:40', '14:00', '15:10', '17:40', '20:15'] },
                            { name: 'Bue Marino', times: ['07:38', '08:48', '12:43', '14:03', '15:13', '17:43', '20:18'] },
                            { name: 'Capolinea Pantelleria', times: ['07:40', '08:50', '12:45', '14:05', '15:15', '17:45', '20:20'] }
                        ]
                    }
                },
                {
                    id: 'linea-siba',
                    name: 'Linea Pantelleria - Aeroporto - Buccuram - Sibà',
                    legend: '',
                    qrUrl: '',
                    andata: {
                        title: 'Linea Pantelleria - Aeroporto - Buccuram - Sibà',
                        tripLabel: 'Corsa Andata n°',
                        trips: ['1', '2', '3', '4'],
                        stops: [
                            { name: 'Capolinea Pantelleria', times: ['06:00', '11:40', '14:10', '17:55'] },
                            { name: 'Via Salibi', times: ['06:03', '11:43', '14:13', '17:58'] },
                            { name: 'Acropoli San Marco', times: ['06:05', '11:45', '14:15', '18:00'] },
                            { name: 'Santuario Margana', times: ['06:10', '11:50', '14:20', '18:05'] },
                            { name: 'Aeroporto', times: ['06:12', '11:52', '14:22', '18:07'] },
                            { name: 'Buccuram', times: ['', '12:08', '14:38', '18:23'] },
                            { name: 'Capolinea Sibà', times: ['06:45', '12:15', '14:45', '18:30'] }
                        ]
                    },
                    ritorno: {
                        title: 'Linea Sibà - Buccuram - Aeroporto - Pantelleria',
                        tripLabel: 'Corsa Ritorno n°',
                        trips: ['1', '2', '3', '4'],
                        stops: [
                            { name: 'Capolinea Sibà', times: ['07:10', '12:20', '14:50', '18:35'] },
                            { name: 'Buccuram', times: ['07:20', '', '', ''] },
                            { name: 'Aeroporto', times: ['07:25', '12:35', '15:05', '18:50'] },
                            { name: 'Santuario Margana', times: ['07:27', '12:37', '15:07', '18:52'] },
                            { name: 'Acropoli San Marco', times: ['07:29', '12:39', '15:09', '18:54'] },
                            { name: 'Via Salibi', times: ['07:32', '12:42', '15:12', '18:57'] },
                            { name: 'Capolinea Pantelleria', times: ['07:40', '12:50', '15:20', '19:05'] }
                        ]
                    }
                },
                {
                    id: 'linea-aeroporto',
                    name: 'Linea Pantelleria - Aeroporto',
                    legend: '',
                    qrUrl: '',
                    andata: {
                        title: 'Linea Pantelleria - Aeroporto',
                        tripLabel: 'Corsa di Andata n°',
                        trips: ['1', '2', '3', '4', '5', '6', '7'],
                        stops: [
                            { name: 'Capolinea Pantelleria', times: ['06:00', '08:25', '11:40', '14:10', '16:10', '17:55', '20:20'] },
                            { name: 'Lungomare P. Borsellino', times: ['06:01', '08:26', '11:41', '14:11', '16:11', '17:56', '20:21'] },
                            { name: 'Borgo Italia', times: ['06:02', '08:27', '11:42', '14:12', '16:12', '17:57', '20:22'] },
                            { name: 'Guardia Costiera', times: ['06:03', '08:28', '11:43', '14:13', '16:13', '17:58', '20:23'] },
                            { name: 'Via Salibi', times: ['06:05', '08:30', '11:45', '14:15', '16:15', '18:00', '20:25'] },
                            { name: 'Aeroporto', times: ['06:12', '08:37', '11:52', '14:22', '16:22', '18:07', '20:32'] }
                        ]
                    },
                    ritorno: {
                        title: 'Linea Aeroporto - Pantelleria',
                        tripLabel: 'Corsa di Ritorno n°',
                        trips: ['1', '2', '3', '4', '5', '6', '7'],
                        stops: [
                            { name: 'Aeroporto', times: ['07:25', '08:50', '12:35', '15:05', '16:23', '18:50', '20:35'] },
                            { name: 'Via Salibi', times: ['07:35', '09:00', '12:45', '15:15', '16:33', '19:00', '20:45'] },
                            { name: 'Via Venezia', times: ['07:36', '09:01', '12:46', '15:16', '16:34', '19:01', '20:46'] },
                            { name: 'Via Napoli', times: ['07:37', '09:02', '12:47', '15:17', '16:35', '19:02', '20:47'] },
                            { name: 'Capolinea Pantelleria', times: ['07:40', '09:05', '12:50', '15:20', '16:38', '19:05', '20:50'] }
                        ]
                    }
                }
            ]
        };
    }

    /* =========================================================================
       3. MIGRAZIONE RETROCOMPATIBILE, STATO & PERSISTENZA LOCALSTORAGE
       ========================================================================= */
    function migrateAndMergeData(parsed) {
        const def = getDefaultData();
        if (!parsed || typeof parsed !== 'object') return def;

        const oldHeader = parsed.header || {};
        let header;
        if (Array.isArray(oldHeader.blocks)) {
            header = {
                borderBottom: oldHeader.borderBottom !== undefined ? !!oldHeader.borderBottom : def.header.borderBottom,
                zoneStacking: { ...def.header.zoneStacking, ...(oldHeader.zoneStacking || {}) },
                blocks: oldHeader.blocks.map(b => ({ ...b }))
            };
        } else {
            // Migrazione da v1 a v2 modulare senza perdita dati
            const blocks = getDefaultHeaderBlocks();
            const logoBlk = blocks.find(b => b.id === 'blk-logo-mtb');
            const compBlk = blocks.find(b => b.id === 'blk-company');
            const titleBlk = blocks.find(b => b.id === 'blk-title');

            if (logoBlk) {
                if (oldHeader.customLogoDataUrl !== undefined) logoBlk.dataUrl = oldHeader.customLogoDataUrl;
                if (oldHeader.logoHeight !== undefined) logoBlk.height = Number(oldHeader.logoHeight) || 52;
                if (oldHeader.showLogo !== undefined) logoBlk.visible = !!oldHeader.showLogo;
            }
            if (compBlk) {
                if (oldHeader.showCompanyInfo !== undefined) compBlk.visible = !!oldHeader.showCompanyInfo;
                ['companyName', 'address', 'piva', 'certs', 'opSite', 'website'].forEach(k => {
                    if (oldHeader[k] !== undefined) compBlk[k] = oldHeader[k];
                });
            }
            if (titleBlk) {
                if (oldHeader.mainTitle !== undefined) titleBlk.mainTitle = oldHeader.mainTitle;
                if (parsed.style?.titleFontSize !== undefined) titleBlk.titleSize = Number(parsed.style.titleFontSize) || 18;
            }
            header = {
                borderBottom: true,
                zoneStacking: { left: 'row', center: 'column', right: 'row' },
                blocks
            };
        }

        // Migrazione banner
        const banner = { ...def.banner, ...(parsed.banner || {}) };
        if (!parsed.banner) {
            if (parsed.style?.showStopBanner !== undefined) banner.show = !!parsed.style.showStopBanner;
            if (parsed.style?.bannerBg) banner.bgColor = parsed.style.bannerBg;
            if (parsed.style?.highlightBorder) {
                banner.borderColor = parsed.style.highlightBorder;
                banner.tagBg = parsed.style.highlightBorder;
            }
            if (parsed.style?.highlightText) banner.stopNameColor = parsed.style.highlightText;
            if (oldHeader.subtitle || oldHeader.validity) {
                const combined = [oldHeader.subtitle, oldHeader.validity].filter(Boolean).join(' ').trim();
                if (combined) banner.validityText = combined;
            }
        }
        if (!Array.isArray(banner.order) || banner.order.length !== 4) {
            banner.order = [...def.banner.order];
        }

        // Migrazione footer
        const footer = { ...def.footer, ...(parsed.footer || {}) };
        if (!parsed.footer) {
            if (oldHeader.showSignature !== undefined) footer.showSignature = !!oldHeader.showSignature;
            if (oldHeader.showQrCode !== undefined) footer.showQrCode = !!oldHeader.showQrCode;
            if (oldHeader.sigTitle !== undefined) footer.sigTitle = oldHeader.sigTitle;
            if (oldHeader.sigName !== undefined) footer.sigName = oldHeader.sigName;
            if (oldHeader.qrText !== undefined) footer.qrText = oldHeader.qrText;
        }

        // Migrazione style
        const parsedStyle = { ...(parsed.style || {}) };
        delete parsedStyle.bannerPalette;
        const style = { ...def.style, ...parsedStyle };

        return {
            version: 2,
            header,
            banner,
            footer,
            qr: {
                globalUrl: parsed.qr?.globalUrl || def.qr.globalUrl,
                stopUrls: { ...(parsed.qr?.stopUrls || {}) }
            },
            style,
            routes: Array.isArray(parsed.routes) && parsed.routes.length > 0 ? parsed.routes : def.routes
        };
    }

    function loadData() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return getDefaultData();
            return migrateAndMergeData(JSON.parse(raw));
        } catch (err) {
            console.warn('Errore lettura localStorage, caricati dati predefiniti:', err);
            return getDefaultData();
        }
    }

    let appData = loadData();

    const uiState = {
        activeTab: 'single',
        // Pagina 1: Stampa Singola
        singleMode: 'route',
        singleRouteId: appData.routes[0]?.id || '',
        singleDirection: 'both',
        singleStop: 'Scauri',
        singleGlobalStop: 'Bue Marino',
        singleFormat: 'A4',
        singleOrientation: 'portrait',
        singleTableLayout: 'auto',
        singleZoom: 'fit',

        // Pagina 2: Batch
        batchMode: 'route',
        batchRouteId: appData.routes[0]?.id || '',
        batchDirection: 'both',
        batchFormat: 'A4',
        batchOrientation: 'portrait',
        batchTableLayout: 'auto',
        batchZoom: 'fit',
        batchSelectedKeys: new Set(),

        // Pagina 3: Editor
        editorSubtab: 'routes',
        editorRouteId: appData.routes[0]?.id || '',
        editorDir: 'andata',
        stopsFilter: '',
        qrStopFilter: '',

        // Pagina 4: Stile
        styleSubtab: 'presets',
        stylePreviewMode: 'route',
        stylePreviewOrientation: 'portrait',
        expandedHeaderBlockId: appData.header.blocks[0]?.id || null
    };

    let saveTimer = null;
    function saveData(showStatus = true) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
            if (showStatus) {
                const badgeText = document.getElementById('save-status-text');
                if (badgeText) {
                    const now = new Date();
                    const hh = String(now.getHours()).padStart(2, '0');
                    const mm = String(now.getMinutes()).padStart(2, '0');
                    badgeText.textContent = `Salvato alle ${hh}:${mm}`;
                }
            }
        } catch (err) {
            console.error('Impossibile salvare in localStorage:', err);
            showToast('Spazio di archiviazione locale esaurito (prova con un\'immagine più leggera).', 'error');
        }
    }

    function scheduleSave() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => saveData(true), 220);
    }

    /* =========================================================================
       4. UTILITY: ESCAPE, TOAST, MODALE, IMMAGINI, FERMATE, QR
       ========================================================================= */
    function escHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function normStop(name) {
        return String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
    }

    function toTitleCaseIt(str) {
        return String(str || '').trim().toLowerCase().replace(/(^|[\s\-'])([a-zàèéìòóù])/g, (_, sep, ch) => sep + ch.toUpperCase());
    }

    function showToast(msg, type = 'info') {
        const container = document.getElementById('toast-container');
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.textContent = msg;
        container.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(6px)';
            el.style.transition = 'all 0.2s ease';
            setTimeout(() => el.remove(), 220);
        }, 2900);
    }

    let modalConfirmCb = null;
    function openConfirmModal(title, message, onConfirm, confirmLabel = 'Conferma', danger = false) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-message').textContent = message;
        const btnOk = document.getElementById('modal-confirm');
        btnOk.textContent = confirmLabel;
        btnOk.className = danger ? 'btn btn-danger' : 'btn btn-primary';
        modalConfirmCb = onConfirm;
        document.getElementById('custom-modal').classList.add('open');
    }

    function closeConfirmModal() {
        document.getElementById('custom-modal').classList.remove('open');
        modalConfirmCb = null;
    }

    /* Ottimizzazione automatica immagini raster grandi per non saturare localStorage */
    function readImageFileOptimized(file, callback) {
        if (!file || !file.type.startsWith('image/')) {
            showToast('Seleziona un file immagine valido (PNG, JPG, SVG, WEBP).', 'error');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            showToast('Immagine troppo grande (max 5 MB).', 'error');
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            const rawUrl = reader.result;
            // SVG o file sotto 600KB restano intatti
            if (file.type === 'image/svg+xml' || file.size <= 600 * 1024) {
                callback(rawUrl);
                return;
            }
            const img = new Image();
            img.onload = () => {
                const maxDim = 900;
                let w = img.width;
                let h = img.height;
                if (w > maxDim || h > maxDim) {
                    const ratio = Math.min(maxDim / w, maxDim / h);
                    w = Math.round(w * ratio);
                    h = Math.round(h * ratio);
                }
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
                const compressed = outType === 'image/png' ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.85);
                callback(compressed);
            };
            img.onerror = () => callback(rawUrl);
            img.src = rawUrl;
        };
        reader.readAsDataURL(file);
    }

    function getRouteUniqueStops(route) {
        const seen = new Map();
        const addList = (list) => {
            (list || []).forEach(s => {
                const clean = String(s.name || '').trim();
                if (!clean) return;
                const key = normStop(clean);
                if (!seen.has(key)) seen.set(key, clean);
            });
        };
        addList(route.andata?.stops);
        addList(route.ritorno?.stops);
        return Array.from(seen.values());
    }

    function getAllIslandStops() {
        const map = new Map();
        appData.routes.forEach(r => {
            getRouteUniqueStops(r).forEach(s => {
                const key = normStop(s);
                if (!map.has(key)) map.set(key, s);
            });
        });
        return Array.from(map.values()).sort((a, b) => a.localeCompare(b, 'it'));
    }

    function getStopRoutesList(stopName) {
        const key = normStop(stopName);
        return appData.routes.filter(r =>
            (r.andata?.stops || []).some(s => normStop(s.name) === key) ||
            (r.ritorno?.stops || []).some(s => normStop(s.name) === key)
        );
    }

    function renameStopGlobally(oldName, newName) {
        const oldKey = normStop(oldName);
        const cleanNew = String(newName || '').trim();
        if (!oldKey || !cleanNew) return false;

        let changed = false;
        appData.routes.forEach(r => {
            ['andata', 'ritorno'].forEach(dir => {
                (r[dir]?.stops || []).forEach(s => {
                    if (normStop(s.name) === oldKey && s.name !== cleanNew) {
                        s.name = cleanNew;
                        changed = true;
                    }
                });
            });
        });

        // Aggiorna eventuale chiave URL QR personalizzata
        const qrKey = Object.keys(appData.qr.stopUrls || {}).find(k => normStop(k) === oldKey);
        if (qrKey && qrKey !== cleanNew) {
            const urlVal = appData.qr.stopUrls[qrKey];
            delete appData.qr.stopUrls[qrKey];
            appData.qr.stopUrls[cleanNew] = urlVal;
        }

        if (normStop(uiState.singleStop) === oldKey) uiState.singleStop = cleanNew;
        if (normStop(uiState.singleGlobalStop) === oldKey) uiState.singleGlobalStop = cleanNew;

        return changed;
    }

    function transformAllStops(transformFn, routeIdOnly = null) {
        const targetRoutes = routeIdOnly
            ? appData.routes.filter(r => r.id === routeIdOnly)
            : appData.routes;

        let count = 0;
        targetRoutes.forEach(r => {
            ['andata', 'ritorno'].forEach(dir => {
                (r[dir]?.stops || []).forEach(s => {
                    const next = transformFn(s.name);
                    if (next && next !== s.name) {
                        s.name = next;
                        count++;
                    }
                });
            });
        });

        if (!routeIdOnly) {
            const nextStopUrls = {};
            Object.entries(appData.qr.stopUrls || {}).forEach(([k, v]) => {
                nextStopUrls[transformFn(k)] = v;
            });
            appData.qr.stopUrls = nextStopUrls;
            if (uiState.singleStop) uiState.singleStop = transformFn(uiState.singleStop);
            if (uiState.singleGlobalStop) uiState.singleGlobalStop = transformFn(uiState.singleGlobalStop);
            // Aggiorna le chiavi batch selezionate preservando la selezione
            const rebuilt = new Set();
            uiState.batchSelectedKeys.forEach(k => {
                if (k.startsWith('route::')) {
                    const parts = k.split('::');
                    rebuilt.add(`route::${parts[1]}::${transformFn(parts.slice(2).join('::'))}`);
                } else if (k.startsWith('island::')) {
                    rebuilt.add(`island::${transformFn(k.slice('island::'.length))}`);
                } else {
                    rebuilt.add(k);
                }
            });
            uiState.batchSelectedKeys = rebuilt;
        }
        return count;
    }

    function resolveQrUrl(stopName, routeObj) {
        const stopKey = stopName ? Object.keys(appData.qr.stopUrls || {}).find(k => normStop(k) === normStop(stopName)) : null;
        if (stopKey && appData.qr.stopUrls[stopKey]?.trim()) {
            return { url: appData.qr.stopUrls[stopKey].trim(), source: 'Fermata' };
        }
        if (routeObj && routeObj.qrUrl?.trim()) {
            return { url: routeObj.qrUrl.trim(), source: 'Tratta' };
        }
        const fallback = (appData.qr.globalUrl || DEFAULT_QR_URL).trim() || DEFAULT_QR_URL;
        return { url: fallback, source: 'Predefinito' };
    }

    const qrCache = new Map();
    function generateQrSvg(url) {
        const cleanUrl = (url || DEFAULT_QR_URL).trim();
        if (qrCache.has(cleanUrl)) return qrCache.get(cleanUrl);
        try {
            if (typeof window.qrcode === 'function') {
                const qr = window.qrcode(0, 'M');
                qr.addData(cleanUrl);
                qr.make();
                const count = qr.getModuleCount();
                const pad = 2;
                const size = count + pad * 2;
                let pathD = '';
                for (let r = 0; r < count; r++) {
                    for (let c = 0; c < count; c++) {
                        if (qr.isDark(r, c)) {
                            pathD += `M${c + pad},${r + pad}h1v1h-1z`;
                        }
                    }
                }
                const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#ffffff"/><path d="${pathD}" fill="#111111"/></svg>`;
                qrCache.set(cleanUrl, svg);
                return svg;
            }
        } catch (err) {
            console.warn('Errore generazione QR:', err);
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#f8fafc" stroke="#94a3b8"/><text x="40" y="38" text-anchor="middle" font-family="Arial" font-size="9" font-weight="700" fill="#334155">QR OFFLINE</text><text x="40" y="51" text-anchor="middle" font-family="Arial" font-size="7" fill="#64748b">Connetti rete</text></svg>`;
    }

    /* =========================================================================
       5. MOTORE DI RENDERING FOGLI & MOTORE ANTI-OVERFLOW
       ========================================================================= */
    function getPaperDimensionsMm(format, orientation) {
        if (format === 'A3') {
            return orientation === 'landscape' ? { w: 420, h: 297 } : { w: 297, h: 420 };
        }
        return orientation === 'landscape' ? { w: 297, h: 210 } : { w: 210, h: 297 };
    }

    function buildSheetStyleVars(format, orientation, mode, routeCount = 1) {
        const st = appData.style;
        const ft = appData.footer;

        const formatFactor = format === 'A3' ? 1.32 : 1.0;
        let densityFactor = 1.0;

        if (mode === 'fullboard') {
            densityFactor = format === 'A3' ? 0.62 : 0.56;
        } else if (mode === 'multistop') {
            if (routeCount >= 5) densityFactor = 0.64;
            else if (routeCount === 4) densityFactor = 0.70;
            else if (routeCount === 3) densityFactor = 0.78;
            else if (routeCount === 2) densityFactor = 0.88;
        }

        const userScale = (Number(st.sheetScale) || 100) / 100;
        const effScale = formatFactor * densityFactor * userScale;

        const tableSize = Math.max(7, +(st.tableFontSize * effScale).toFixed(2));
        const cellPy = Math.max(1.2, +(st.cellPaddingY * effScale).toFixed(2));
        const qrSize = Math.max(44, Math.round(st.qrSize * (format === 'A3' ? 1.24 : 1.0) * (mode === 'fullboard' ? 0.85 : 1)));
        const fmtScale = +(formatFactor * (mode === 'fullboard' ? 0.86 : 1) * userScale).toFixed(3);
        const hlBorderW = st.bwMode ? '2.5px' : '2px';

        return [
            `--st-font:${st.fontFamily}`,
            `--st-fmt-scale:${fmtScale}`,
            `--st-table-size:${tableSize}px`,
            `--st-cell-py:${cellPy}px`,
            `--st-border-w:${st.borderWidth}px`,
            `--st-border-color:${st.borderColor}`,
            `--st-th-bg:${st.headerBg}`,
            `--st-th-text:${st.headerText}`,
            `--st-cell-bg:${st.cellBg || '#ffffff'}`,
            `--st-cell-text:${st.cellText || '#111111'}`,
            `--st-stop-col-bg:${st.stopColBg || '#ffffff'}`,
            `--st-stop-col-text:${st.stopColText || '#111111'}`,
            `--st-empty-text:${st.emptyCellText || '#9ca3af'}`,
            `--st-zebra-bg:${st.zebraBg}`,
            `--st-hl-bg:${st.highlightBg}`,
            `--st-hl-text:${st.highlightText}`,
            `--st-hl-border:${st.highlightBorder}`,
            `--st-hl-border-w:${hlBorderW}`,
            `--st-qr-size:${qrSize}px`,
            `--st-qr-text-size:${+((Number(ft.qrTextSize) || 10) * (format === 'A3' ? 1.2 : 1)).toFixed(2)}px`,
            `--st-section-gap:${mode === 'fullboard' ? '2.2mm' : (format === 'A3' ? '4.5mm' : '3.2mm')}`,
            `--st-body-gap:${mode === 'fullboard' ? '2.2mm' : (mode === 'multistop' && routeCount >= 3 ? '2.4mm' : '3.5mm')}`
        ].join(';');
    }

    function renderHeaderBlockHtml(blk) {
        if (!blk || !blk.visible) return '';

        if (blk.type === 'image') {
            const h = Number(blk.height) || 52;
            const mw = Number(blk.maxWidth) || 260;
            let mediaHtml = '';
            if (blk.dataUrl) {
                mediaHtml = `<img src="${escHtml(blk.dataUrl)}" alt="${escHtml(blk.label || 'Immagine')}" />`;
            } else if (blk.isDefaultMtb) {
                mediaHtml = DEFAULT_MTB_SVG;
            } else {
                mediaHtml = `<div style="padding:6px 10px;border:1px dashed #94a3b8;border-radius:4px;font-size:9px;color:#64748b;">Immagine non caricata</div>`;
            }
            const capHtml = blk.caption
                ? `<div class="sheet-image-caption" style="font-size:calc(${Number(blk.captionSize) || 8.5}px * var(--st-fmt-scale, 1));color:${escHtml(blk.captionColor || '#374151')};">${escHtml(blk.caption)}</div>`
                : '';
            return `<div class="sheet-header-block sheet-block-image" style="--blk-h:${h}px;--blk-mw:${mw}px;">${mediaHtml}${capHtml}</div>`;
        }

        if (blk.type === 'company') {
            const fSize = Number(blk.fontSize) || 9.5;
            const align = blk.align || 'left';
            const color = blk.textColor || '#222222';
            return `
              <div class="sheet-header-block sheet-company" style="font-size:calc(${fSize}px * var(--st-fmt-scale, 1));text-align:${align};color:${escHtml(color)};">
                ${blk.companyName ? `<div class="sheet-company-name" style="color:${escHtml(color)};">${escHtml(blk.companyName)}</div>` : ''}
                ${(blk.address || blk.piva) ? `<div>${escHtml(blk.address || '')}${blk.address && blk.piva ? ' • ' : ''}${escHtml(blk.piva || '')}</div>` : ''}
                ${blk.certs ? `<div>${escHtml(blk.certs)}</div>` : ''}
                ${blk.opSite ? `<div>${escHtml(blk.opSite)}</div>` : ''}
                ${blk.contacts ? `<div style="white-space:pre-line;">${escHtml(blk.contacts)}</div>` : ''}
                ${blk.website ? `<div><strong>${escHtml(blk.website)}</strong></div>` : ''}
              </div>`;
        }

        if (blk.type === 'title') {
            const tSize = Number(blk.titleSize) || 18;
            const align = blk.align || 'right';
            const tCol = blk.titleColor || '#111111';
            const sCol = blk.subColor || '#374151';
            return `
              <div class="sheet-header-block" style="text-align:${align};">
                ${blk.mainTitle ? `<div class="sheet-main-title" style="font-size:calc(${tSize}px * var(--st-fmt-scale, 1));color:${escHtml(tCol)};">${escHtml(blk.mainTitle)}</div>` : ''}
                ${blk.subtitle ? `<div class="sheet-subtitle" style="font-size:calc(${tSize}px * 0.66 * var(--st-fmt-scale, 1));color:${escHtml(sCol)};">${escHtml(blk.subtitle)}</div>` : ''}
                ${blk.validity ? `<div class="sheet-validity" style="font-size:calc(${tSize}px * 0.56 * var(--st-fmt-scale, 1));color:${escHtml(sCol)};">${escHtml(blk.validity)}</div>` : ''}
              </div>`;
        }

        if (blk.type === 'text') {
            const fSize = Number(blk.fontSize) || 10;
            const align = blk.align || 'left';
            const hCol = blk.headingColor || '#111111';
            const bCol = blk.textColor || '#222222';
            const borderCls = blk.showBorder ? 'with-border' : '';
            return `
              <div class="sheet-header-block sheet-text-block ${borderCls}" style="font-size:calc(${fSize}px * var(--st-fmt-scale, 1));text-align:${align};color:${escHtml(bCol)};">
                ${blk.heading ? `<div class="sheet-text-block-heading" style="color:${escHtml(hCol)};font-weight:${blk.boldHeading !== false ? '800' : '600'};">${escHtml(blk.heading)}</div>` : ''}
                ${blk.body ? `<div class="sheet-text-block-body">${escHtml(blk.body)}</div>` : ''}
              </div>`;
        }

        return '';
    }

    function renderModularHeaderHtml() {
        const hd = appData.header;
        const blocks = (hd.blocks || []).filter(b => b.visible);
        if (!blocks.length) return '';

        const zones = { left: [], center: [], right: [] };
        blocks.forEach(b => {
            const z = ['left', 'center', 'right'].includes(b.zone) ? b.zone : 'left';
            zones[z].push(renderHeaderBlockHtml(b));
        });

        const hasCenter = zones.center.length > 0;
        const stacking = hd.zoneStacking || { left: 'row', center: 'column', right: 'row' };

        const renderZone = (zoneKey) => {
            const items = zones[zoneKey];
            if (!items.length && !hasCenter) return '';
            const stackCls = stacking[zoneKey] === 'column' ? 'stack-col' : '';
            return `<div class="sheet-header-zone sheet-header-zone-${zoneKey} ${stackCls}">${items.join('')}</div>`;
        };

        const headerClasses = [
            'sheet-header',
            hd.borderBottom === false ? 'no-border' : '',
            hasCenter ? 'has-center' : ''
        ].filter(Boolean).join(' ');

        return `
          <header class="${headerClasses}">
            ${renderZone('left')}
            ${hasCenter ? renderZone('center') : ''}
            ${renderZone('right')}
          </header>`;
    }

    function renderBannerHtml(mode, highlightStop, route, matchedRoutes) {
        const bn = appData.banner;
        if (!bn.show) return '';

        const isFullboard = mode === 'fullboard' || !highlightStop;
        if (isFullboard && !bn.showOnFullboard) return '';

        const order = Array.isArray(bn.order) ? bn.order : ['label', 'stopName', 'validity', 'tag'];
        const autoTag = isFullboard
            ? `${matchedRoutes.length} Linee Attive`
            : (mode === 'multistop'
                ? `${matchedRoutes.length} ${matchedRoutes.length === 1 ? 'Linea' : 'Linee'} in transito`
                : (route?.name || ''));
        const tagText = bn.tagCustomText?.trim() ? bn.tagCustomText.trim() : autoTag;

        const mainPieces = [];
        let tagHtml = '';

        order.forEach(elKey => {
            if (elKey === 'label' && bn.showLabel && !isFullboard && bn.labelText) {
                const style = [
                    `font-size:calc(${Number(bn.labelSize) || 9.5}px * var(--st-fmt-scale, 1))`,
                    `color:${escHtml(bn.labelColor || '#78350f')}`,
                    `font-weight:${bn.labelBold !== false ? '700' : '500'}`,
                    bn.labelUppercase ? 'text-transform:uppercase' : 'text-transform:none'
                ].join(';');
                mainPieces.push(`<div class="sheet-stop-banner-label" style="${style}">${escHtml(bn.labelText)}</div>`);
            } else if (elKey === 'stopName' && bn.showStopName && !isFullboard && highlightStop) {
                const fullStop = `${bn.stopNamePrefix || ''}${highlightStop}`;
                const style = [
                    `font-size:calc(${Number(bn.stopNameSize) || 17}px * var(--st-fmt-scale, 1))`,
                    `color:${escHtml(bn.stopNameColor || '#111111')}`,
                    `font-weight:${bn.stopNameBold !== false ? '800' : '600'}`,
                    bn.stopNameUppercase ? 'text-transform:uppercase' : 'text-transform:none'
                ].join(';');
                mainPieces.push(`<div class="sheet-stop-banner-name" style="${style}">${escHtml(fullStop)}</div>`);
            } else if (elKey === 'validity' && bn.showValidity && bn.validityText?.trim()) {
                const style = [
                    `font-size:calc(${Number(bn.validitySize) || 10.5}px * var(--st-fmt-scale, 1))`,
                    `color:${escHtml(bn.validityColor || '#374151')}`,
                    `font-weight:${bn.validityBold ? '700' : '500'}`,
                    `font-style:${bn.validityItalic ? 'italic' : 'normal'}`
                ].join(';');
                mainPieces.push(`<div class="sheet-stop-banner-validity" style="${style}">${escHtml(bn.validityText)}</div>`);
            } else if (elKey === 'tag' && bn.showTag && tagText) {
                const style = [
                    `font-size:calc(${Number(bn.tagSize) || 10}px * var(--st-fmt-scale, 1))`,
                    `background:${escHtml(bn.tagBg || '#d97706')}`,
                    `color:${escHtml(bn.tagTextColor || '#ffffff')}`
                ].join(';');
                tagHtml = `<div class="sheet-stop-banner-tag" style="${style}">${escHtml(tagText)}</div>`;
            }
        });

        if (!mainPieces.length && !tagHtml) return '';

        const leftAcc = Number(bn.accentLeftWidth ?? 5);
        const bw = Number(bn.borderWidth ?? 1.5);
        const bCol = escHtml(bn.borderColor || '#d97706');
        const boxStyle = [
            `background:${escHtml(bn.bgColor || '#fef9c3')}`,
            `border:${bw}px solid ${bCol}`,
            leftAcc > 0 ? `border-left:${leftAcc}px solid ${bCol}` : '',
            `border-radius:${Number(bn.borderRadius ?? 5)}px`,
            `padding:${Number(bn.paddingY ?? 8)}px ${Number(bn.paddingX ?? 14)}px`,
            bn.fontFamily && bn.fontFamily !== 'inherit' ? `font-family:${bn.fontFamily}` : ''
        ].filter(Boolean).join(';');

        // Rispetta l'ordine: se tag è prima di tutto o alla fine in layout non-split
        const layoutCls = `banner-layout-${bn.layout || 'split'}`;
        const tagFirst = bn.layout !== 'split' && order[0] === 'tag';

        return `
          <div class="sheet-stop-banner ${layoutCls}" style="${boxStyle}">
            ${tagFirst && tagHtml ? tagHtml : ''}
            ${mainPieces.length ? `<div class="banner-main-col">${mainPieces.join('')}</div>` : ''}
            ${!tagFirst && tagHtml ? tagHtml : ''}
          </div>`;
    }

    function renderTimetableHtml(dirObj, highlightStopName) {
        const st = appData.style;
        const trips = dirObj.trips || [];
        const stops = dirObj.stops || [];
        const hlNorm = highlightStopName ? normStop(highlightStopName) : '';
        const colSpan = trips.length + 1;

        const tableClasses = [
            'tt-table',
            st.zebraEnabled ? 'zebra' : '',
            st.boldHighlightTimes ? 'bold-hl' : '',
            st.tabularNums ? 'tabular-nums' : ''
        ].filter(Boolean).join(' ');

        const tripHeaders = trips.map(t => `<th>${escHtml(t)}</th>`).join('');

        const rowsHtml = stops.map(stop => {
            const isHl = hlNorm && normStop(stop.name) === hlNorm;
            const bwArrow = (isHl && st.bwMode) ? '<span class="hl-arrow-bw">▶</span>' : '';
            const badgeHtml = (isHl && st.showSeiQui) ? '<span class="sei-qui-badge">SEI QUI</span>' : '';

            const cells = trips.map((_, idx) => {
                const val = (stop.times && stop.times[idx]) ? String(stop.times[idx]).trim() : '';
                if (!val) return `<td class="time-cell time-empty">—</td>`;
                return `<td class="time-cell">${escHtml(val)}</td>`;
            }).join('');

            return `<tr class="${isHl ? 'row-highlighted' : ''}">
              <td class="stop-name">${bwArrow}${escHtml(stop.name)}${badgeHtml}</td>
              ${cells}
            </tr>`;
        }).join('');

        return `
          <div class="tt-wrap">
            <table class="${tableClasses}">
              <thead>
                <tr class="tt-title-row">
                  <th colspan="${colSpan}">${escHtml(dirObj.title)}</th>
                </tr>
                <tr class="tt-trips-row">
                  <th class="stop-col-head">${escHtml(dirObj.tripLabel || 'Corsa n°')}</th>
                  ${tripHeaders}
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>`;
    }

    function renderFooterHtml(mode, highlightStop, route) {
        const ft = appData.footer;
        if (!ft.showQrCode && !ft.showSignature) return '';

        const qrPos = ['left', 'center', 'right'].includes(ft.qrPosition) ? ft.qrPosition : 'left';
        const qrRes = resolveQrUrl(mode === 'fullboard' ? '' : highlightStop, mode === 'route' ? route : null);

        let effectiveAlign = ft.qrTextAlign || 'auto';
        if (effectiveAlign === 'auto') {
            if (ft.qrTextLayout === 'below') effectiveAlign = 'center';
            else if (qrPos === 'right') effectiveAlign = 'right';
            else effectiveAlign = 'left';
        }

        const qrTextStyle = [
            ft.qrTextFont && ft.qrTextFont !== 'inherit' ? `font-family:${ft.qrTextFont}` : '',
            `font-size:var(--st-qr-text-size, 10px)`,
            `color:${escHtml(ft.qrTextColor || '#111111')}`,
            `text-align:${effectiveAlign}`
        ].filter(Boolean).join(';');

        const qrTitleStyle = [
            `font-weight:${ft.qrTextWeight || '700'}`,
            `font-style:${ft.qrTextItalic ? 'italic' : 'normal'}`
        ].join(';');

        const qrLayoutCls = ft.qrTextLayout === 'below' ? 'qr-layout-below' : '';
        const qrBlockHtml = ft.showQrCode ? `
          <div class="sheet-qr-block ${qrLayoutCls}">
            <div class="sheet-qr-box">${generateQrSvg(qrRes.url)}</div>
            <div class="sheet-qr-text" style="${qrTextStyle}">
              ${ft.qrText ? `<div class="sheet-qr-title" style="${qrTitleStyle}">${escHtml(ft.qrText)}</div>` : ''}
              ${ft.qrShowUrl ? `<div class="sheet-qr-url" style="color:${escHtml(ft.qrUrlColor || '#4b5563')};">${escHtml(qrRes.url)}</div>` : ''}
            </div>
          </div>` : '';

        const sigHtml = ft.showSignature ? `
          <div class="sheet-signature">
            ${ft.sigBrand ? `<div class="sheet-sig-brand">${escHtml(ft.sigBrand)}</div>` : ''}
            ${ft.sigTitle ? `<div class="sheet-sig-role">${escHtml(ft.sigTitle)}</div>` : ''}
            ${ft.sigName ? `<div class="sheet-sig-name">${escHtml(ft.sigName)}</div>` : ''}
          </div>` : '';

        const footerClasses = [
            'sheet-footer',
            `qr-pos-${qrPos}`,
            !ft.showSignature ? 'no-sig' : '',
            !ft.showQrCode ? 'no-qr' : ''
        ].filter(Boolean).join(' ');

        let inner = '';
        if (qrPos === 'center') {
            if (ft.showSignature) {
                inner = `<div></div>${qrBlockHtml || '<div></div>'}${sigHtml}`;
            } else {
                inner = qrBlockHtml;
            }
        } else if (qrPos === 'right') {
            inner = `${sigHtml}${qrBlockHtml}`;
        } else {
            inner = `${qrBlockHtml}${sigHtml}`;
        }

        return `<footer class="${footerClasses}">${inner}</footer>`;
    }

    function renderSheetHtml(options) {
        const {
            mode = 'route',
            route = null,
            direction = 'both',
            highlightStop = '',
            format = 'A4',
            orientation = 'portrait',
            tableLayout = 'auto'
        } = options;

        let matchedRoutes = [];
        if (mode === 'route' && route) {
            matchedRoutes = [route];
        } else if (mode === 'multistop' && highlightStop) {
            const target = normStop(highlightStop);
            matchedRoutes = appData.routes.filter(r =>
                (r.andata?.stops || []).some(s => normStop(s.name) === target) ||
                (r.ritorno?.stops || []).some(s => normStop(s.name) === target)
            );
        } else if (mode === 'fullboard') {
            matchedRoutes = appData.routes;
        }

        // Disposizione intelligente tabelle: in multi-linea con tante tratte usa 2 colonne automatiche
        let colsClass = 'cols-1';
        if (direction === 'both') {
            if (tableLayout === 'side') colsClass = 'cols-2';
            else if (tableLayout === 'stack') colsClass = 'cols-1';
            else if (orientation === 'landscape' || (mode === 'multistop' && matchedRoutes.length >= 3)) colsClass = 'cols-2';
        }

        const styleVars = buildSheetStyleVars(format, orientation, mode, matchedRoutes.length);
        const headerHtml = renderModularHeaderHtml();
        const bannerHtml = renderBannerHtml(mode, highlightStop, route, matchedRoutes);

        let bodyInnerHtml = '';
        if (matchedRoutes.length === 0) {
            bodyInnerHtml = `<div style="padding:24px;text-align:center;color:#64748b;border:1px dashed #cbd5e1;border-radius:8px;">Nessuna tratta trovata per questa selezione.</div>`;
        } else if (mode === 'fullboard') {
            bodyInnerHtml = `<div class="fullboard-grid fb-cols-2">` + matchedRoutes.map(r => `
              <div class="route-block">
                <div class="tables-grid cols-1">
                  ${renderTimetableHtml(r.andata, '')}
                  ${renderTimetableHtml(r.ritorno, '')}
                </div>
                ${r.legend ? `<div class="route-legend">Legenda: ${escHtml(r.legend)}</div>` : ''}
              </div>`).join('') + `</div>`;
        } else {
            bodyInnerHtml = matchedRoutes.map(r => {
                const showA = direction === 'both' || direction === 'andata';
                const showR = direction === 'both' || direction === 'ritorno';
                let includeA = showA;
                let includeR = showR;
                if (mode === 'multistop' && highlightStop) {
                    const target = normStop(highlightStop);
                    includeA = (r.andata?.stops || []).some(s => normStop(s.name) === target);
                    includeR = (r.ritorno?.stops || []).some(s => normStop(s.name) === target);
                }
                const effectiveCols = (includeA && includeR) ? colsClass : 'cols-1';
                return `
                  <div class="route-block">
                    <div class="tables-grid ${effectiveCols}">
                      ${includeA ? renderTimetableHtml(r.andata, highlightStop) : ''}
                      ${includeR ? renderTimetableHtml(r.ritorno, highlightStop) : ''}
                    </div>
                    ${r.legend ? `<div class="route-legend">Legenda: ${escHtml(r.legend)}</div>` : ''}
                  </div>`;
            }).join('');
        }

        const footerHtml = renderFooterHtml(mode, highlightStop, route);

        return `
          <article class="sheet-page fmt-${format} ori-${orientation}" style="${styleVars}">
            <div class="sheet-content">
              ${headerHtml}
              ${bannerHtml}
              <div class="sheet-body">
                <div class="sheet-body-inner">${bodyInnerHtml}</div>
              </div>
              ${footerHtml}
            </div>
          </article>`;
    }

    /* =========================================================================
       MOTORE ANTI-OVERFLOW: GARANTISCE CHE LE TABELLE NON VADANO MAI SOTTO IL FOOTER
       ========================================================================= */
    function fitSheetTables(sheetEl) {
        if (!sheetEl) return false;
        const bodyEl = sheetEl.querySelector('.sheet-body');
        const innerEl = sheetEl.querySelector('.sheet-body-inner');
        if (!bodyEl || !innerEl) return false;

        // Ripristina eventuali trasformazioni precedenti
        innerEl.style.transform = '';
        innerEl.style.transformOrigin = 'top center';
        innerEl.style.width = '';
        bodyEl.style.removeProperty('--st-table-size');
        bodyEl.style.removeProperty('--st-cell-py');
        bodyEl.style.removeProperty('--st-body-gap');
        delete sheetEl.dataset.autofit;

        const availH = bodyEl.clientHeight;
        const availW = bodyEl.clientWidth;
        if (availH <= 10 || availW <= 10) return false;

        if (innerEl.scrollHeight <= availH && innerEl.scrollWidth <= availW) {
            return false;
        }

        const computed = window.getComputedStyle(sheetEl);
        let curFont = parseFloat(computed.getPropertyValue('--st-table-size')) || 11.5;
        let curPy = parseFloat(computed.getPropertyValue('--st-cell-py')) || 4;
        let curGapMm = parseFloat(computed.getPropertyValue('--st-body-gap')) || 3.5;

        let adjusted = false;

        // Fase 1: Compattamento tipografico full-width (max 6 passaggi)
        for (let step = 0; step < 6; step++) {
            if (innerEl.scrollHeight <= availH && innerEl.scrollWidth <= availW) break;
            curFont = Math.max(6.2, +(curFont * 0.88).toFixed(2));
            curPy = Math.max(0.6, +(curPy * 0.78).toFixed(2));
            curGapMm = Math.max(1.2, +(curGapMm * 0.82).toFixed(2));
            bodyEl.style.setProperty('--st-table-size', `${curFont}px`);
            bodyEl.style.setProperty('--st-cell-py', `${curPy}px`);
            bodyEl.style.setProperty('--st-body-gap', `${curGapMm}mm`);
            adjusted = true;
        }

        // Fase 2: Garanzia matematica tramite scale proporzionale se ancora eccede
        const needH = innerEl.scrollHeight;
        const needW = innerEl.scrollWidth;
        if (needH > availH || needW > availW) {
            const scaleH = (availH - 2) / needH;
            const scaleW = (availW - 2) / needW;
            const scale = Math.max(0.25, Math.min(scaleH, scaleW, 1));
            if (needW > availW) {
                innerEl.style.width = `${needW}px`;
                innerEl.style.transformOrigin = 'top left';
            } else {
                innerEl.style.transformOrigin = 'top center';
            }
            innerEl.style.transform = `scale(${scale.toFixed(4)})`;
            adjusted = true;
        }

        if (adjusted) sheetEl.dataset.autofit = '1';
        return adjusted;
    }

    function mountScaledSheets(viewportEl, sheetsHtmlArray, format, orientation, zoomMode) {
        if (!viewportEl) return false;
        if (!sheetsHtmlArray.length) {
            viewportEl.innerHTML = `<div style="margin:auto;text-align:center;color:#475569;background:#fff;padding:24px 32px;border-radius:10px;border:1px solid #cbd5e1;">
                <div style="font-weight:700;font-size:15px;margin-bottom:4px;">Nessun foglio selezionato</div>
                <div style="font-size:13px;">Seleziona almeno una fermata dalla colonna di sinistra per visualizzare l'anteprima di stampa.</div>
            </div>`;
            return false;
        }

        const dims = getPaperDimensionsMm(format, orientation);
        const pxPerMm = 3.7795275591;
        const sheetPxW = dims.w * pxPerMm;
        const sheetPxH = dims.h * pxPerMm;

        let scale = 0.5;
        if (zoomMode === 'fit') {
            const availW = Math.max(260, viewportEl.clientWidth - 44);
            const availH = Math.max(360, viewportEl.clientHeight - 44);
            scale = Math.min(availW / sheetPxW, availH / sheetPxH, 1.0);
            if (sheetsHtmlArray.length > 1) {
                scale = Math.min(availW / sheetPxW, 0.72);
            }
            scale = Math.max(0.22, +scale.toFixed(3));
        } else {
            scale = Number(zoomMode) || 0.5;
        }

        const scaledW = Math.round(sheetPxW * scale);
        const scaledH = Math.round(sheetPxH * scale);

        viewportEl.innerHTML = sheetsHtmlArray.map((html, i) => `
          <div class="preview-scale-wrapper" style="width:${scaledW}px;height:${scaledH}px;" data-page-index="${i + 1}">
            <div class="preview-scale-inner" style="width:${sheetPxW}px;height:${sheetPxH}px;transform:scale(${scale});">
              ${html}
            </div>
          </div>`).join('');

        let anyAutoFit = false;
        viewportEl.querySelectorAll('.sheet-page').forEach(sheetEl => {
            if (fitSheetTables(sheetEl)) anyAutoFit = true;
        });
        return anyAutoFit;
    }

    /* =========================================================================
       6. STAMPA NATIVA (@page DINAMICO) & STAMPA IN FINESTRA PULITA
       ========================================================================= */
    function updateDynamicPageRule(format, orientation) {
        const styleEl = document.getElementById('dynamic-page-style');
        styleEl.textContent = `@page { size: ${format} ${orientation}; margin: 0; }`;
    }

    function triggerNativePrint(sheetsHtmlArray, format, orientation) {
        if (!sheetsHtmlArray.length) {
            showToast('Seleziona almeno una pagina da stampare.', 'error');
            return;
        }
        updateDynamicPageRule(format, orientation);
        const stage = document.getElementById('print-stage');
        // Misura off-screen in coordinate reali prima di aprire la finestra di stampa
        stage.style.cssText = 'display:block;position:fixed;left:-99999px;top:0;visibility:hidden;pointer-events:none;';
        stage.innerHTML = sheetsHtmlArray.join('');
        stage.querySelectorAll('.sheet-page').forEach(sheetEl => fitSheetTables(sheetEl));
        stage.removeAttribute('style');

        setTimeout(() => {
            window.print();
        }, 80);
    }

    function collectPrintCssText() {
        // Risolve l'URL assoluto di style.css con fallback a regole estratte dai fogli di stile caricati
        try {
            return { href: new URL('style.css', window.location.href).href, inlineCss: '' };
        } catch (e) {
            let css = '';
            Array.from(document.styleSheets).forEach(ss => {
                try {
                    Array.from(ss.cssRules || []).forEach(r => { css += r.cssText + '\n'; });
                } catch (_) { /* ignore CORS */ }
            });
            return { href: '', inlineCss: css };
        }
    }

    function triggerCleanPopupPrint(sheetsHtmlArray, format, orientation, docTitle) {
        if (!sheetsHtmlArray.length) {
            showToast('Seleziona almeno una pagina da stampare.', 'error');
            return;
        }
        const win = window.open('', '_blank', 'width=1100,height=800');
        if (!win) {
            showToast('Il browser ha bloccato la finestra popup. Abilita i popup o usa "Stampa Foglio".', 'error');
            return;
        }

        const cssSource = collectPrintCssText();
        const styleTag = cssSource.href
            ? `<link rel="stylesheet" href="${escHtml(cssSource.href)}" />`
            : `<style>${cssSource.inlineCss}</style>`;

        const fitFnSrc = fitSheetTables.toString();

        const htmlDoc = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <title>${escHtml(docTitle || 'Stampa Orari MTB Pantelleria')}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  ${styleTag}
  <style>
    @page { size: ${format} ${orientation}; margin: 0; }
    html, body { margin: 0; padding: 0; background: #cbd5e1; font-family: Arial, sans-serif; }
    .popup-bar {
      position: sticky; top: 0; z-index: 50;
      background: #182334; color: #fff; padding: 10px 18px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      font-family: Inter, Arial, sans-serif; font-size: 13px;
      border-bottom: 3px solid #e8a81e;
    }
    .popup-btn {
      background: #e8a81e; color: #111827; border: none; border-radius: 7px;
      padding: 8px 16px; font-weight: 700; font-size: 13px; cursor: pointer;
    }
    .popup-pages {
      padding: 18px; display: flex; flex-direction: column; align-items: center; gap: 18px;
    }
    .popup-pages .sheet-page {
      box-shadow: 0 10px 28px rgba(0,0,0,0.25);
    }
    @media print {
      html, body { background: #ffffff !important; }
      .popup-bar { display: none !important; }
      .popup-pages { padding: 0 !important; gap: 0 !important; display: block !important; }
      .popup-pages .sheet-page {
        box-shadow: none !important;
        margin: 0 !important;
        page-break-after: always;
        break-after: page;
      }
      .popup-pages .sheet-page:last-child {
        page-break-after: auto;
        break-after: auto;
      }
    }
  </style>
</head>
<body>
  <div class="popup-bar">
    <div><strong>Finestra di Stampa Pulita</strong> • ${sheetsHtmlArray.length} ${sheetsHtmlArray.length === 1 ? 'pagina' : 'pagine'} • Formato ${format} ${orientation === 'portrait' ? 'Verticale' : 'Orizzontale'}</div>
    <button class="popup-btn" onclick="window.print()">Stampa Ora / Salva PDF</button>
  </div>
  <div class="popup-pages">
    ${sheetsHtmlArray.join('')}
  </div>
  <script>
    ${fitFnSrc}
    window.addEventListener('load', function() {
      document.querySelectorAll('.sheet-page').forEach(function(el) { fitSheetTables(el); });
      setTimeout(function() { window.print(); }, 250);
    });
  <\/script>
</body>
</html>`;

        win.document.open();
        win.document.write(htmlDoc);
        win.document.close();
    }

    /* =========================================================================
       7. LOGICA PAGINA 1: STAMPA SINGOLA & ANTEPRIMA
       ========================================================================= */
    function populateSingleControls() {
        const routeSel = document.getElementById('single-route-select');
        if (!appData.routes.some(r => r.id === uiState.singleRouteId)) {
            uiState.singleRouteId = appData.routes[0]?.id || '';
        }
        routeSel.innerHTML = appData.routes.map(r =>
            `<option value="${escHtml(r.id)}" ${r.id === uiState.singleRouteId ? 'selected' : ''}>${escHtml(r.name)}</option>`
        ).join('');

        const curRoute = appData.routes.find(r => r.id === uiState.singleRouteId);
        const stopSel = document.getElementById('single-stop-select');
        const stops = curRoute ? getRouteUniqueStops(curRoute) : [];
        if (uiState.singleStop && !stops.some(s => normStop(s) === normStop(uiState.singleStop))) {
            uiState.singleStop = stops[0] || '';
        }
        stopSel.innerHTML = `<option value="">— Nessuna evidenziazione —</option>` + stops.map(s =>
            `<option value="${escHtml(s)}" ${normStop(s) === normStop(uiState.singleStop) ? 'selected' : ''}>${escHtml(s)}</option>`
        ).join('');

        const islandStops = getAllIslandStops();
        const gStopSel = document.getElementById('single-global-stop-select');
        if (!islandStops.some(s => normStop(s) === normStop(uiState.singleGlobalStop))) {
            uiState.singleGlobalStop = islandStops[0] || '';
        }
        gStopSel.innerHTML = islandStops.map(s =>
            `<option value="${escHtml(s)}" ${normStop(s) === normStop(uiState.singleGlobalStop) ? 'selected' : ''}>${escHtml(s)}</option>`
        ).join('');

        const qPreset = document.getElementById('quick-preset-select');
        qPreset.innerHTML = Object.values(STYLE_PRESETS).map(p =>
            `<option value="${p.id}" ${appData.style.id === p.id ? 'selected' : ''}>${escHtml(p.name)}</option>`
        ).join('') + (appData.style.id === 'custom' ? `<option value="custom" selected>Stile Personalizzato</option>` : '');

        document.getElementById('single-ctrl-route').style.display = uiState.singleMode === 'route' ? 'flex' : 'none';
        document.getElementById('single-ctrl-multistop').style.display = uiState.singleMode === 'multistop' ? 'flex' : 'none';
        document.getElementById('single-layout-field').style.display = uiState.singleMode === 'fullboard' ? 'none' : 'flex';

        document.getElementById('single-dir-select').value = uiState.singleDirection;
        document.getElementById('single-table-layout').value = uiState.singleTableLayout;
    }

    function getSingleSheetHtml() {
        const curRoute = appData.routes.find(r => r.id === uiState.singleRouteId);
        const hlStop = uiState.singleMode === 'route'
            ? uiState.singleStop
            : (uiState.singleMode === 'multistop' ? uiState.singleGlobalStop : '');

        return renderSheetHtml({
            mode: uiState.singleMode,
            route: curRoute,
            direction: uiState.singleMode === 'route' ? uiState.singleDirection : 'both',
            highlightStop: hlStop,
            format: uiState.singleFormat,
            orientation: uiState.singleOrientation,
            tableLayout: uiState.singleTableLayout
        });
    }

    function renderSinglePreview() {
        const dims = getPaperDimensionsMm(uiState.singleFormat, uiState.singleOrientation);
        const oriLabel = uiState.singleOrientation === 'portrait' ? 'Verticale' : 'Orizzontale';
        document.getElementById('single-preview-meta').textContent = `${uiState.singleFormat} ${oriLabel} • ${dims.w} × ${dims.h} mm`;

        const curRoute = appData.routes.find(r => r.id === uiState.singleRouteId);
        const activeStop = uiState.singleMode === 'route' ? uiState.singleStop : (uiState.singleMode === 'multistop' ? uiState.singleGlobalStop : '');
        const qrInfo = resolveQrUrl(activeStop, uiState.singleMode === 'route' ? curRoute : null);
        const qrBadge = document.getElementById('single-qr-badge');
        qrBadge.textContent = `QR (${qrInfo.source})`;
        qrBadge.title = qrInfo.url;

        if (uiState.singleMode === 'multistop') {
            const lines = getStopRoutesList(uiState.singleGlobalStop);
            document.getElementById('multistop-info-hint').textContent =
                `Trovate ${lines.length} ${lines.length === 1 ? 'linea' : 'linee'} in transito da "${uiState.singleGlobalStop}": ${lines.map(l => l.name).join(', ')}.`;
        }

        const html = getSingleSheetHtml();
        const vp = document.getElementById('single-preview-viewport');
        const autoFitted = mountScaledSheets(vp, [html], uiState.singleFormat, uiState.singleOrientation, uiState.singleZoom);
        document.getElementById('single-autofit-badge').style.display = autoFitted ? 'inline-flex' : 'none';
    }

    /* =========================================================================
       8. LOGICA PAGINA 2: STAMPA MULTIPLA FERMATE (BATCH)
       ========================================================================= */
    function initBatchDefaultSelection() {
        uiState.batchSelectedKeys.clear();
        const route = appData.routes.find(r => r.id === uiState.batchRouteId) || appData.routes[0];
        if (!route) return;
        getRouteUniqueStops(route).forEach(stop => {
            uiState.batchSelectedKeys.add(`route::${route.id}::${stop}`);
        });
    }

    function populateBatchControls() {
        const routeSel = document.getElementById('batch-route-select');
        if (!appData.routes.some(r => r.id === uiState.batchRouteId)) {
            uiState.batchRouteId = appData.routes[0]?.id || '';
        }
        routeSel.innerHTML = appData.routes.map(r =>
            `<option value="${escHtml(r.id)}" ${r.id === uiState.batchRouteId ? 'selected' : ''}>${escHtml(r.name)}</option>`
        ).join('');

        document.getElementById('batch-route-controls').style.display = uiState.batchMode === 'route' ? 'flex' : 'none';
        document.getElementById('batch-dir-select').value = uiState.batchDirection;
        document.getElementById('batch-table-layout').value = uiState.batchTableLayout;

        renderBatchChecklist();
    }

    function renderBatchChecklist() {
        const box = document.getElementById('batch-checklist');
        let html = '';

        if (uiState.batchMode === 'route') {
            const route = appData.routes.find(r => r.id === uiState.batchRouteId);
            if (route) {
                const stops = getRouteUniqueStops(route);
                html = stops.map(stop => {
                    const key = `route::${route.id}::${stop}`;
                    const checked = uiState.batchSelectedKeys.has(key) ? 'checked' : '';
                    const isCap = normStop(stop).includes('capolinea');
                    return `
                      <label class="check-row">
                        <input type="checkbox" data-bkey="${escHtml(key)}" data-cap="${isCap ? '1' : '0'}" ${checked} />
                        <span style="flex:1;font-weight:${isCap ? '700' : '500'};">${escHtml(stop)}</span>
                        ${isCap ? '<span class="badge">Capolinea</span>' : ''}
                      </label>`;
                }).join('');
            }
        } else if (uiState.batchMode === 'free') {
            html = appData.routes.map(route => {
                const stops = getRouteUniqueStops(route);
                return `<div class="check-group-title">${escHtml(route.name)}</div>` +
                    stops.map(stop => {
                        const key = `route::${route.id}::${stop}`;
                        const checked = uiState.batchSelectedKeys.has(key) ? 'checked' : '';
                        const isCap = normStop(stop).includes('capolinea');
                        return `
                          <label class="check-row">
                            <input type="checkbox" data-bkey="${escHtml(key)}" data-cap="${isCap ? '1' : '0'}" ${checked} />
                            <span style="flex:1;">${escHtml(stop)}</span>
                          </label>`;
                    }).join('');
            }).join('');
        } else if (uiState.batchMode === 'island') {
            const allStops = getAllIslandStops();
            html = `<div class="check-group-title">Un foglio Multi-Linea per ogni fermata dell'isola</div>` +
                allStops.map(stop => {
                    const key = `island::${stop}`;
                    const checked = uiState.batchSelectedKeys.has(key) ? 'checked' : '';
                    const isCap = normStop(stop).includes('capolinea');
                    return `
                      <label class="check-row">
                        <input type="checkbox" data-bkey="${escHtml(key)}" data-cap="${isCap ? '1' : '0'}" ${checked} />
                        <span style="flex:1;">${escHtml(stop)}</span>
                      </label>`;
                }).join('');
        }

        box.innerHTML = html;

        box.querySelectorAll('input[type="checkbox"]').forEach(cb => {
            cb.addEventListener('change', () => {
                const k = cb.getAttribute('data-bkey');
                if (cb.checked) uiState.batchSelectedKeys.add(k);
                else uiState.batchSelectedKeys.delete(k);
                renderBatchPreview();
            });
        });
    }

    function buildBatchSheetsArray() {
        const sheets = [];
        const visibleCbs = document.querySelectorAll('#batch-checklist input[type="checkbox"]');
        visibleCbs.forEach(cb => {
            if (!cb.checked) return;
            const key = cb.getAttribute('data-bkey');
            if (key.startsWith('route::')) {
                const parts = key.split('::');
                const rId = parts[1];
                const stopName = parts.slice(2).join('::');
                const route = appData.routes.find(r => r.id === rId);
                if (!route) return;
                sheets.push(renderSheetHtml({
                    mode: 'route',
                    route,
                    direction: uiState.batchMode === 'route' ? uiState.batchDirection : 'both',
                    highlightStop: stopName,
                    format: uiState.batchFormat,
                    orientation: uiState.batchOrientation,
                    tableLayout: uiState.batchTableLayout
                }));
            } else if (key.startsWith('island::')) {
                const stopName = key.slice('island::'.length);
                sheets.push(renderSheetHtml({
                    mode: 'multistop',
                    highlightStop: stopName,
                    format: uiState.batchFormat,
                    orientation: uiState.batchOrientation,
                    tableLayout: uiState.batchTableLayout
                }));
            }
        });
        return sheets;
    }

    function renderBatchPreview() {
        const sheets = buildBatchSheetsArray();
        const count = sheets.length;
        document.getElementById('batch-count-badge').textContent = `${count} ${count === 1 ? 'pagina' : 'pagine'}`;
        const oriLabel = uiState.batchOrientation === 'portrait' ? 'Verticale' : 'Orizzontale';
        document.getElementById('batch-preview-meta').textContent = `${count} ${count === 1 ? 'pagina pronta' : 'pagine pronte'} • ${uiState.batchFormat} ${oriLabel}`;

        const vp = document.getElementById('batch-preview-viewport');
        mountScaledSheets(vp, sheets, uiState.batchFormat, uiState.batchOrientation, uiState.batchZoom);
    }

    /* =========================================================================
       9. LOGICA PAGINA 3: EDITOR TRATTE, ELENCO FERMATE & LINK QR
       ========================================================================= */
    function renderEditorRoutesList() {
        const listEl = document.getElementById('editor-routes-list');
        if (!appData.routes.some(r => r.id === uiState.editorRouteId)) {
            uiState.editorRouteId = appData.routes[0]?.id || '';
        }

        listEl.innerHTML = appData.routes.map((r, idx) => `
          <div class="route-list-item ${r.id === uiState.editorRouteId ? 'active' : ''}" data-rid="${escHtml(r.id)}">
            <div class="row-between" style="flex-wrap:nowrap;">
              <strong style="font-size:13px;line-height:1.25;">${escHtml(r.name)}</strong>
              <div class="row" style="gap:3px;flex-wrap:nowrap;">
                <button type="button" class="icon-btn btn-move-route" data-idx="${idx}" data-dir="-1" title="Sposta su" ${idx === 0 ? 'disabled style="opacity:0.35;"' : ''}>↑</button>
                <button type="button" class="icon-btn btn-move-route" data-idx="${idx}" data-dir="1" title="Sposta giù" ${idx === appData.routes.length - 1 ? 'disabled style="opacity:0.35;"' : ''}>↓</button>
              </div>
            </div>
            <div class="hint">${r.andata.stops.length} fermate • ${r.andata.trips.length} corse A / ${r.ritorno.trips.length} corse R</div>
          </div>`).join('');

        listEl.querySelectorAll('.route-list-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (e.target.closest('.btn-move-route')) return;
                uiState.editorRouteId = item.getAttribute('data-rid');
                renderEditorRoutesList();
                renderEditorActiveRoute();
            });
        });

        listEl.querySelectorAll('.btn-move-route').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = Number(btn.getAttribute('data-idx'));
                const dir = Number(btn.getAttribute('data-dir'));
                const target = idx + dir;
                if (target < 0 || target >= appData.routes.length) return;
                const [moved] = appData.routes.splice(idx, 1);
                appData.routes.splice(target, 0, moved);
                saveData();
                renderEditorRoutesList();
                populateSingleControls();
                populateBatchControls();
            });
        });
    }

    function renderEditorActiveRoute() {
        const route = appData.routes.find(r => r.id === uiState.editorRouteId);
        if (!route) return;

        document.getElementById('editor-current-route-heading').textContent = `Modifica: ${route.name}`;
        document.getElementById('ed-route-name').value = route.name || '';
        document.getElementById('ed-route-qr').value = route.qrUrl || '';
        document.getElementById('ed-route-legend').value = route.legend || '';

        const dirObj = route[uiState.editorDir];
        document.getElementById('ed-dir-title').value = dirObj.title || '';
        document.getElementById('ed-dir-triplabel').value = dirObj.tripLabel || '';

        const trips = dirObj.trips || [];
        const stops = dirObj.stops || [];

        const headCols = trips.map((t, cIdx) => `
          <th>
            <div style="display:flex;align-items:center;gap:3px;">
              <input type="text" class="time-input ed-trip-head" data-cidx="${cIdx}" value="${escHtml(t)}" aria-label="Intestazione corsa ${cIdx + 1}" />
              <button type="button" class="icon-btn danger ed-del-trip" data-cidx="${cIdx}" title="Elimina corsa">✕</button>
            </div>
          </th>`).join('');

        const bodyRows = stops.map((s, rIdx) => {
            const timeCells = trips.map((_, cIdx) => `
              <td>
                <input type="text" class="time-input ed-cell-time" data-ridx="${rIdx}" data-cidx="${cIdx}" value="${escHtml(s.times[cIdx] || '')}" placeholder="—" />
              </td>`).join('');

            return `
              <tr>
                <td style="white-space:nowrap;width:90px;text-align:center;">
                  <button type="button" class="icon-btn ed-move-stop" data-ridx="${rIdx}" data-dir="-1" title="Sposta su" ${rIdx === 0 ? 'disabled style="opacity:0.35;"' : ''}>↑</button>
                  <button type="button" class="icon-btn ed-move-stop" data-ridx="${rIdx}" data-dir="1" title="Sposta giù" ${rIdx === stops.length - 1 ? 'disabled style="opacity:0.35;"' : ''}>↓</button>
                  <button type="button" class="icon-btn danger ed-del-stop" data-ridx="${rIdx}" title="Elimina fermata">✕</button>
                </td>
                <td>
                  <input type="text" class="stop-input ed-stop-name" data-ridx="${rIdx}" value="${escHtml(s.name)}" />
                </td>
                ${timeCells}
              </tr>`;
        }).join('');

        const wrap = document.getElementById('ed-table-container');
        wrap.innerHTML = `
          <table class="editor-table">
            <thead>
              <tr>
                <th style="width:90px;">Azioni</th>
                <th style="text-align:left;padding-left:10px;">Nome Fermata</th>
                ${headCols}
              </tr>
            </thead>
            <tbody>${bodyRows}</tbody>
          </table>`;

        wrap.querySelectorAll('.ed-trip-head').forEach(inp => {
            inp.addEventListener('input', () => {
                dirObj.trips[Number(inp.dataset.cidx)] = inp.value;
                scheduleSave();
            });
        });

        wrap.querySelectorAll('.ed-stop-name').forEach(inp => {
            inp.addEventListener('input', () => {
                dirObj.stops[Number(inp.dataset.ridx)].name = inp.value;
                scheduleSave();
            });
        });

        wrap.querySelectorAll('.ed-cell-time').forEach(inp => {
            inp.addEventListener('input', () => {
                dirObj.stops[Number(inp.dataset.ridx)].times[Number(inp.dataset.cidx)] = inp.value.trim();
                scheduleSave();
            });
        });

        wrap.querySelectorAll('.ed-del-trip').forEach(btn => {
            btn.addEventListener('click', () => {
                const cIdx = Number(btn.dataset.cidx);
                if (dirObj.trips.length <= 1) {
                    showToast('Deve rimanere almeno una corsa nella tabella.', 'error');
                    return;
                }
                dirObj.trips.splice(cIdx, 1);
                dirObj.stops.forEach(s => s.times.splice(cIdx, 1));
                saveData();
                renderEditorActiveRoute();
                renderEditorRoutesList();
            });
        });

        wrap.querySelectorAll('.ed-del-stop').forEach(btn => {
            btn.addEventListener('click', () => {
                const rIdx = Number(btn.dataset.ridx);
                dirObj.stops.splice(rIdx, 1);
                saveData();
                renderEditorActiveRoute();
                renderEditorRoutesList();
            });
        });

        wrap.querySelectorAll('.ed-move-stop').forEach(btn => {
            btn.addEventListener('click', () => {
                const rIdx = Number(btn.dataset.ridx);
                const d = Number(btn.dataset.dir);
                const target = rIdx + d;
                if (target < 0 || target >= dirObj.stops.length) return;
                const [moved] = dirObj.stops.splice(rIdx, 1);
                dirObj.stops.splice(target, 0, moved);
                saveData();
                renderEditorActiveRoute();
            });
        });
    }

    /* Sotto-scheda 3B: Elenco Completo Fermate */
    function renderAllStopsDirectory() {
        const allStops = getAllIslandStops();
        const filter = normStop(uiState.stopsFilter);
        const filtered = allStops.filter(s => !filter || normStop(s).includes(filter));

        document.getElementById('stops-total-badge').textContent = `${allStops.length} fermate uniche`;
        const wrap = document.getElementById('all-stops-list-wrap');

        if (!filtered.length) {
            wrap.innerHTML = `<div style="padding:24px;text-align:center;color:#64748b;">Nessuna fermata trovata per "${escHtml(uiState.stopsFilter)}".</div>`;
            return;
        }

        wrap.innerHTML = filtered.map((stop, idx) => {
            const routes = getStopRoutesList(stop);
            const routeBadges = routes.map(r => `<span class="badge badge-blue" style="font-size:10.5px;">${escHtml(r.name.replace(/^Linea\s+/i, ''))}</span>`).join(' ');
            return `
              <div class="stop-directory-row">
                <span class="hint" style="font-weight:700;text-align:center;">#${idx + 1}</span>
                <div class="row" style="flex-wrap:nowrap;">
                  <input type="text" class="input dir-stop-input" data-orig="${escHtml(stop)}" value="${escHtml(stop)}" style="padding:6px 9px;font-weight:600;" />
                </div>
                <div class="row" style="gap:4px;">${routeBadges}</div>
                <div class="row" style="justify-content:flex-end;flex-wrap:nowrap;">
                  <button type="button" class="btn btn-sm dir-stop-upper" data-stop="${escHtml(stop)}" title="Metti in MAIUSCOLO questa fermata">AA</button>
                  <button type="button" class="btn btn-sm btn-primary dir-stop-preview" data-stop="${escHtml(stop)}" title="Apri Anteprima Multi-Linea per questa fermata">Anteprima</button>
                </div>
              </div>`;
        }).join('');

        wrap.querySelectorAll('.dir-stop-input').forEach(inp => {
            inp.addEventListener('change', () => {
                const orig = inp.dataset.orig;
                const val = inp.value.trim();
                if (!val) {
                    inp.value = orig;
                    return;
                }
                if (renameStopGlobally(orig, val)) {
                    saveData();
                    renderAllStopsDirectory();
                    renderEditorActiveRoute();
                    populateSingleControls();
                    populateBatchControls();
                    showToast(`Fermata rinominata in "${val}" su tutte le tratte.`, 'success');
                }
            });
        });

        wrap.querySelectorAll('.dir-stop-upper').forEach(btn => {
            btn.addEventListener('click', () => {
                const orig = btn.dataset.stop;
                const up = orig.toLocaleUpperCase('it-IT');
                if (renameStopGlobally(orig, up)) {
                    saveData();
                    renderAllStopsDirectory();
                    renderEditorActiveRoute();
                    populateSingleControls();
                    populateBatchControls();
                    showToast(`"${up}" convertita in maiuscolo.`, 'success');
                }
            });
        });

        wrap.querySelectorAll('.dir-stop-preview').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.singleMode = 'multistop';
                uiState.singleGlobalStop = btn.dataset.stop;
                document.querySelectorAll('#single-mode-pills .mode-pill').forEach(b => b.classList.toggle('active', b.dataset.mode === 'multistop'));
                switchTab('single');
            });
        });
    }

    /* Sotto-scheda 3C: Gestione Link QR */
    function renderQrManager() {
        const globalInp = document.getElementById('qr-global-url');
        globalInp.value = appData.qr.globalUrl || DEFAULT_QR_URL;
        document.getElementById('qr-global-mini').innerHTML = generateQrSvg(globalInp.value);

        const rWrap = document.getElementById('qr-routes-table-wrap');
        rWrap.innerHTML = `<div class="stack-sm">` + appData.routes.map(r => {
            const effUrl = r.qrUrl?.trim() || appData.qr.globalUrl || DEFAULT_QR_URL;
            return `
              <div style="border:1px solid var(--ui-border);border-radius:8px;padding:10px;background:#f8fafc;">
                <div class="row-between" style="margin-bottom:6px;">
                  <strong style="font-size:13px;">${escHtml(r.name)}</strong>
                  <span class="badge ${r.qrUrl?.trim() ? 'badge-green' : ''}">${r.qrUrl?.trim() ? 'Link Tratta' : 'Usa Globale'}</span>
                </div>
                <div class="row" style="flex-wrap:nowrap;">
                  <input type="url" class="input qr-route-inp" data-rid="${escHtml(r.id)}" value="${escHtml(r.qrUrl || '')}" placeholder="Eredita link globale..." style="font-size:12.5px;" />
                  <div class="qr-mini-box" id="qr-mini-r-${escHtml(r.id)}" style="width:42px;height:42px;flex-shrink:0;background:#fff;border:1px solid #cbd5e1;border-radius:5px;padding:2px;">
                    ${generateQrSvg(effUrl)}
                  </div>
                </div>
              </div>`;
        }).join('') + `</div>`;

        rWrap.querySelectorAll('.qr-route-inp').forEach(inp => {
            inp.addEventListener('input', () => {
                const route = appData.routes.find(r => r.id === inp.dataset.rid);
                if (!route) return;
                route.qrUrl = inp.value.trim();
                const eff = route.qrUrl || appData.qr.globalUrl || DEFAULT_QR_URL;
                const mini = document.getElementById(`qr-mini-r-${route.id}`);
                if (mini) mini.innerHTML = generateQrSvg(eff);
                scheduleSave();
            });
        });

        renderQrStopsList();
    }

    function renderQrStopsList() {
        const sWrap = document.getElementById('qr-stops-table-wrap');
        const filter = normStop(uiState.qrStopFilter);
        const allStops = getAllIslandStops().filter(s => !filter || normStop(s).includes(filter));

        sWrap.innerHTML = `<div class="stack-sm">` + allStops.map((stop, idx) => {
            const existingKey = Object.keys(appData.qr.stopUrls || {}).find(k => normStop(k) === normStop(stop));
            const customVal = existingKey ? (appData.qr.stopUrls[existingKey] || '') : '';
            const effUrl = customVal.trim() || appData.qr.globalUrl || DEFAULT_QR_URL;

            return `
              <div style="border:1px solid var(--ui-border);border-radius:8px;padding:9px;background:#fff;">
                <div class="row-between" style="margin-bottom:5px;">
                  <strong style="font-size:12.5px;">${escHtml(stop)}</strong>
                  <span class="badge ${customVal.trim() ? 'badge-amber' : ''}">${customVal.trim() ? 'Personalizzato' : 'Predefinito'}</span>
                </div>
                <div class="row" style="flex-wrap:nowrap;">
                  <input type="url" class="input qr-stop-inp" data-stop="${escHtml(stop)}" data-idx="${idx}" value="${escHtml(customVal)}" placeholder="Lascia vuoto per ereditare..." style="font-size:12px;padding:6px 8px;" />
                  <div id="qr-mini-s-${idx}" style="width:40px;height:40px;flex-shrink:0;background:#fff;border:1px solid #cbd5e1;border-radius:5px;padding:2px;">
                    ${generateQrSvg(effUrl)}
                  </div>
                </div>
              </div>`;
        }).join('') + `</div>`;

        sWrap.querySelectorAll('.qr-stop-inp').forEach(inp => {
            inp.addEventListener('input', () => {
                const stopName = inp.dataset.stop;
                const val = inp.value.trim();
                if (val) appData.qr.stopUrls[stopName] = val;
                else delete appData.qr.stopUrls[stopName];
                const eff = val || appData.qr.globalUrl || DEFAULT_QR_URL;
                const mini = document.getElementById(`qr-mini-s-${inp.dataset.idx}`);
                if (mini) mini.innerHTML = generateQrSvg(eff);
                scheduleSave();
            });
        });
    }

    /* =========================================================================
       10. LOGICA PAGINA 4: STILE, FRONTESPIZIO MODULARE, BANNER & FOOTER/QR
       ========================================================================= */
    function renderStylePresetsGrid() {
        const grid = document.getElementById('style-presets-grid');
        grid.innerHTML = Object.values(STYLE_PRESETS).map(p => `
          <button type="button" class="preset-card ${appData.style.id === p.id ? 'active' : ''}" data-pid="${p.id}">
            <div class="preset-swatches">
              <span class="swatch" style="background:${p.headerBg};"></span>
              <span class="swatch" style="background:${p.highlightBg};"></span>
              <span class="swatch" style="background:${p.highlightBorder};"></span>
              <span class="swatch" style="background:${p.borderColor};"></span>
            </div>
            <div style="font-weight:700;font-size:12.5px;color:#0f172a;">${escHtml(p.name)}</div>
            <div class="hint" style="margin-top:2px;">${escHtml(p.desc)}</div>
          </button>`).join('');

        grid.querySelectorAll('.preset-card').forEach(card => {
            card.addEventListener('click', () => applyStylePreset(card.dataset.pid));
        });
    }

    function applyStylePreset(presetId) {
        const preset = STYLE_PRESETS[presetId];
        if (!preset) return;
        appData.style = cloneStylePreset(presetId);
        if (preset.bannerPalette) {
            Object.assign(appData.banner, preset.bannerPalette);
        }
        saveData();
        syncStyleInputsFromState();
        renderStylePresetsGrid();
        populateSingleControls();
        renderStyleLivePreview();
        if (uiState.activeTab === 'single') renderSinglePreview();
        if (uiState.activeTab === 'batch') renderBatchPreview();
        showToast(`Stile "${preset.name}" applicato!`, 'success');
    }

    function renderHeaderBlocksEditor() {
        const hd = appData.header;
        document.getElementById('hd-borderBottom').checked = hd.borderBottom !== false;
        document.getElementById('hd-stack-left').value = hd.zoneStacking?.left || 'row';
        document.getElementById('hd-stack-center').value = hd.zoneStacking?.center || 'column';
        document.getElementById('hd-stack-right').value = hd.zoneStacking?.right || 'row';

        const listEl = document.getElementById('header-blocks-list');
        const blocks = hd.blocks || [];

        const typeTagMap = { image: 'Immagine/Logo', company: 'Dati Azienda', title: 'Titolo', text: 'Sezione Testo' };

        listEl.innerHTML = blocks.map((blk, idx) => {
            const isExpanded = uiState.expandedHeaderBlockId === blk.id;
            let bodyHtml = '';

            if (isExpanded) {
                const titleInput = `
                  <div class="field">
                    <label class="field-label">Nome Blocco (solo nell'editor)</label>
                    <input type="text" class="input blk-inp" data-prop="label" value="${escHtml(blk.label || '')}" style="padding:5px 8px;font-size:12.5px;" />
                  </div>`;

                if (blk.type === 'image') {
                    bodyHtml = `
                      <div class="block-card-body">
                        ${titleInput}
                        <div class="dropzone blk-img-dropzone">
                          <div style="font-weight:700;font-size:12.5px;color:var(--ui-primary);">Clicca o trascina qui l'immagine (PNG, JPG, SVG)</div>
                          <div class="hint">${blk.dataUrl ? 'Immagine personalizzata caricata' : (blk.isDefaultMtb ? 'Logo MTB vettoriale attivo' : 'Nessuna immagine caricata')}</div>
                          <input type="file" class="blk-img-file" accept="image/png,image/jpeg,image/svg+xml,image/webp" style="display:none;" />
                        </div>
                        ${blk.isDefaultMtb ? `<button type="button" class="btn btn-sm blk-restore-mtb">Ripristina Logo MTB Vettoriale</button>` : ''}
                        <div class="grid-2">
                          <div class="range-row">
                            <label class="field-label">Altezza <span>${Number(blk.height) || 52}px</span></label>
                            <input type="range" class="blk-range" data-prop="height" min="24" max="140" step="2" value="${Number(blk.height) || 52}" />
                          </div>
                          <div class="range-row">
                            <label class="field-label">Largh. Max <span>${Number(blk.maxWidth) || 240}px</span></label>
                            <input type="range" class="blk-range" data-prop="maxWidth" min="60" max="420" step="10" value="${Number(blk.maxWidth) || 240}" />
                          </div>
                        </div>
                        <div class="grid-2">
                          <div class="field">
                            <label class="field-label">Didascalia sotto immagine</label>
                            <input type="text" class="input blk-inp" data-prop="caption" value="${escHtml(blk.caption || '')}" placeholder="Es. Comune di Pantelleria" style="padding:5px 8px;font-size:12.5px;" />
                          </div>
                          <label class="color-field" style="align-self:end;"><span>Colore Didascalia</span><input type="color" class="blk-color" data-prop="captionColor" value="${escHtml(blk.captionColor || '#374151')}" /></label>
                        </div>
                      </div>`;
                } else if (blk.type === 'company') {
                    bodyHtml = `
                      <div class="block-card-body">
                        <div class="grid-2">
                          <div class="field"><label class="field-label">Ragione Sociale</label><input type="text" class="input blk-inp" data-prop="companyName" value="${escHtml(blk.companyName || '')}" /></div>
                          <div class="field"><label class="field-label">Partita IVA</label><input type="text" class="input blk-inp" data-prop="piva" value="${escHtml(blk.piva || '')}" /></div>
                        </div>
                        <div class="field"><label class="field-label">Indirizzo Sede Legale</label><input type="text" class="input blk-inp" data-prop="address" value="${escHtml(blk.address || '')}" /></div>
                        <div class="field"><label class="field-label">Certificazioni</label><input type="text" class="input blk-inp" data-prop="certs" value="${escHtml(blk.certs || '')}" /></div>
                        <div class="field"><label class="field-label">Sede Operativa</label><input type="text" class="input blk-inp" data-prop="opSite" value="${escHtml(blk.opSite || '')}" /></div>
                        <div class="field"><label class="field-label">Sito Web</label><input type="text" class="input blk-inp" data-prop="website" value="${escHtml(blk.website || '')}" /></div>
                        <div class="field"><label class="field-label">Contatti Extra (Tel, Email, PEC...)</label><textarea class="textarea blk-inp" data-prop="contacts" rows="2">${escHtml(blk.contacts || '')}</textarea></div>
                        <div class="grid-3">
                          <div class="range-row">
                            <label class="field-label">Testo <span>${Number(blk.fontSize) || 9.5}px</span></label>
                            <input type="range" class="blk-range" data-prop="fontSize" min="7" max="15" step="0.5" value="${Number(blk.fontSize) || 9.5}" />
                          </div>
                          <label class="color-field"><span>Colore</span><input type="color" class="blk-color" data-prop="textColor" value="${escHtml(blk.textColor || '#222222')}" /></label>
                          <div class="field">
                            <label class="field-label">Allineamento</label>
                            <select class="select blk-sel" data-prop="align" style="padding:4px 6px;font-size:12px;">
                              <option value="left" ${blk.align === 'left' ? 'selected' : ''}>Sinistra</option>
                              <option value="center" ${blk.align === 'center' ? 'selected' : ''}>Centro</option>
                              <option value="right" ${blk.align === 'right' ? 'selected' : ''}>Destra</option>
                            </select>
                          </div>
                        </div>
                      </div>`;
                } else if (blk.type === 'title') {
                    bodyHtml = `
                      <div class="block-card-body">
                        <div class="field"><label class="field-label">Titolo Principale</label><input type="text" class="input blk-inp" data-prop="mainTitle" value="${escHtml(blk.mainTitle || '')}" /></div>
                        <div class="field"><label class="field-label">Sottotitolo (opzionale)</label><input type="text" class="input blk-inp" data-prop="subtitle" value="${escHtml(blk.subtitle || '')}" placeholder="Vuoto se già mostrato nel Banner" /></div>
                        <div class="field"><label class="field-label">Riga Extra / Validità (opzionale)</label><input type="text" class="input blk-inp" data-prop="validity" value="${escHtml(blk.validity || '')}" /></div>
                        <div class="grid-2">
                          <div class="range-row">
                            <label class="field-label">Dim. Titolo <span>${Number(blk.titleSize) || 18}px</span></label>
                            <input type="range" class="blk-range" data-prop="titleSize" min="11" max="30" step="1" value="${Number(blk.titleSize) || 18}" />
                          </div>
                          <div class="field">
                            <label class="field-label">Allineamento</label>
                            <select class="select blk-sel" data-prop="align" style="padding:5px 7px;font-size:12px;">
                              <option value="left" ${blk.align === 'left' ? 'selected' : ''}>Sinistra</option>
                              <option value="center" ${blk.align === 'center' ? 'selected' : ''}>Centro</option>
                              <option value="right" ${blk.align === 'right' ? 'selected' : ''}>Destra</option>
                            </select>
                          </div>
                          <label class="color-field"><span>Colore Titolo</span><input type="color" class="blk-color" data-prop="titleColor" value="${escHtml(blk.titleColor || '#111111')}" /></label>
                          <label class="color-field"><span>Colore Sottotitolo</span><input type="color" class="blk-color" data-prop="subColor" value="${escHtml(blk.subColor || '#374151')}" /></label>
                        </div>
                      </div>`;
                } else if (blk.type === 'text') {
                    bodyHtml = `
                      <div class="block-card-body">
                        ${titleInput}
                        <div class="field"><label class="field-label">Intestazione Sezione</label><input type="text" class="input blk-inp" data-prop="heading" value="${escHtml(blk.heading || '')}" /></div>
                        <div class="field"><label class="field-label">Contenuto Testo (multilinea)</label><textarea class="textarea blk-inp" data-prop="body" rows="3">${escHtml(blk.body || '')}</textarea></div>
                        <div class="grid-2">
                          <div class="range-row">
                            <label class="field-label">Dimensione <span>${Number(blk.fontSize) || 10}px</span></label>
                            <input type="range" class="blk-range" data-prop="fontSize" min="7" max="18" step="0.5" value="${Number(blk.fontSize) || 10}" />
                          </div>
                          <div class="field">
                            <label class="field-label">Allineamento</label>
                            <select class="select blk-sel" data-prop="align" style="padding:5px 7px;font-size:12px;">
                              <option value="left" ${blk.align === 'left' ? 'selected' : ''}>Sinistra</option>
                              <option value="center" ${blk.align === 'center' ? 'selected' : ''}>Centro</option>
                              <option value="right" ${blk.align === 'right' ? 'selected' : ''}>Destra</option>
                            </select>
                          </div>
                          <label class="color-field"><span>Colore Intestazione</span><input type="color" class="blk-color" data-prop="headingColor" value="${escHtml(blk.headingColor || '#111111')}" /></label>
                          <label class="color-field"><span>Colore Testo</span><input type="color" class="blk-color" data-prop="textColor" value="${escHtml(blk.textColor || '#222222')}" /></label>
                        </div>
                        <div class="grid-2">
                          <label class="toggle-row"><span>Titolo Grassetto</span><input type="checkbox" class="blk-chk" data-prop="boldHeading" ${blk.boldHeading !== false ? 'checked' : ''} /></label>
                          <label class="toggle-row"><span>Riquadro Bordo</span><input type="checkbox" class="blk-chk" data-prop="showBorder" ${blk.showBorder ? 'checked' : ''} /></label>
                        </div>
                      </div>`;
                }
            }

            return `
              <div class="block-card" draggable="true" data-idx="${idx}" data-bid="${escHtml(blk.id)}">
                <div class="block-card-head">
                  <div class="row" style="gap:6px;flex:1;min-width:150px;">
                    <span class="block-drag-handle" title="Trascina per riordinare">⠿</span>
                    <input type="checkbox" class="blk-vis" ${blk.visible ? 'checked' : ''} title="Mostra/Nascondi sul foglio" />
                    <div style="min-width:0;">
                      <div style="font-weight:700;font-size:12.5px;line-height:1.2;">${escHtml(blk.label || typeTagMap[blk.type] || 'Blocco')}</div>
                      <div class="hint" style="font-size:10.5px;">${typeTagMap[blk.type] || blk.type}</div>
                    </div>
                  </div>
                  <div class="row" style="gap:4px;">
                    <div class="zone-pills" title="Posizione nel frontespizio">
                      <button type="button" class="zone-pill ${blk.zone === 'left' ? 'active' : ''}" data-zone="left">Sx</button>
                      <button type="button" class="zone-pill ${blk.zone === 'center' ? 'active' : ''}" data-zone="center">Centro</button>
                      <button type="button" class="zone-pill ${blk.zone === 'right' ? 'active' : ''}" data-zone="right">Dx</button>
                    </div>
                    <button type="button" class="icon-btn blk-move" data-dir="-1" title="Sposta su" ${idx === 0 ? 'disabled style="opacity:0.35;"' : ''}>↑</button>
                    <button type="button" class="icon-btn blk-move" data-dir="1" title="Sposta giù" ${idx === blocks.length - 1 ? 'disabled style="opacity:0.35;"' : ''}>↓</button>
                    <button type="button" class="icon-btn blk-toggle-edit" title="${isExpanded ? 'Chiudi' : 'Modifica'}">${isExpanded ? '▾' : '▸'}</button>
                    <button type="button" class="icon-btn danger blk-del" title="Rimuovi blocco">✕</button>
                  </div>
                </div>
                ${bodyHtml}
              </div>`;
        }).join('');

        // Bind eventi sui blocchi
        let dragSrcIdx = null;
        listEl.querySelectorAll('.block-card').forEach(card => {
            const idx = Number(card.dataset.idx);
            const blk = appData.header.blocks[idx];

            card.addEventListener('dragstart', (e) => {
                dragSrcIdx = idx;
                card.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
            });
            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
                listEl.querySelectorAll('.block-card').forEach(c => c.classList.remove('drag-over'));
            });
            card.addEventListener('dragover', (e) => {
                e.preventDefault();
                card.classList.add('drag-over');
            });
            card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
            card.addEventListener('drop', (e) => {
                e.preventDefault();
                card.classList.remove('drag-over');
                if (dragSrcIdx === null || dragSrcIdx === idx) return;
                const [moved] = appData.header.blocks.splice(dragSrcIdx, 1);
                appData.header.blocks.splice(idx, 0, moved);
                dragSrcIdx = null;
                saveData();
                renderHeaderBlocksEditor();
                renderStyleLivePreview();
            });

            card.querySelector('.blk-vis').addEventListener('change', (e) => {
                blk.visible = e.target.checked;
                scheduleSave();
                renderStyleLivePreview();
            });

            card.querySelectorAll('.zone-pill').forEach(zBtn => {
                zBtn.addEventListener('click', () => {
                    blk.zone = zBtn.dataset.zone;
                    if (blk.type === 'title' || blk.type === 'company' || blk.type === 'text') {
                        blk.align = blk.zone === 'center' ? 'center' : (blk.zone === 'right' ? 'right' : 'left');
                    }
                    saveData();
                    renderHeaderBlocksEditor();
                    renderStyleLivePreview();
                });
            });

            card.querySelectorAll('.blk-move').forEach(mBtn => {
                mBtn.addEventListener('click', () => {
                    const dir = Number(mBtn.dataset.dir);
                    const target = idx + dir;
                    if (target < 0 || target >= appData.header.blocks.length) return;
                    const [moved] = appData.header.blocks.splice(idx, 1);
                    appData.header.blocks.splice(target, 0, moved);
                    saveData();
                    renderHeaderBlocksEditor();
                    renderStyleLivePreview();
                });
            });

            card.querySelector('.blk-toggle-edit').addEventListener('click', () => {
                uiState.expandedHeaderBlockId = uiState.expandedHeaderBlockId === blk.id ? null : blk.id;
                renderHeaderBlocksEditor();
            });

            card.querySelector('.blk-del').addEventListener('click', () => {
                if (appData.header.blocks.length <= 1) {
                    showToast('Deve rimanere almeno un blocco nel frontespizio (puoi comunque nasconderlo).', 'error');
                    return;
                }
                appData.header.blocks.splice(idx, 1);
                if (uiState.expandedHeaderBlockId === blk.id) uiState.expandedHeaderBlockId = null;
                saveData();
                renderHeaderBlocksEditor();
                renderStyleLivePreview();
                showToast('Blocco rimosso dal frontespizio.', 'info');
            });

            card.querySelectorAll('.blk-inp').forEach(inp => {
                inp.addEventListener('input', () => {
                    blk[inp.dataset.prop] = inp.value;
                    if (inp.dataset.prop === 'label') {
                        const titleEl = card.querySelector('.block-card-head strong, .block-card-head div[style*="font-weight:700"]');
                        if (titleEl) titleEl.textContent = inp.value || typeTagMap[blk.type];
                    }
                    scheduleSave();
                    renderStyleLivePreview();
                });
            });

            card.querySelectorAll('.blk-range').forEach(rng => {
                rng.addEventListener('input', () => {
                    const val = Number(rng.value);
                    blk[rng.dataset.prop] = val;
                    const span = rng.closest('.range-row')?.querySelector('.field-label span');
                    if (span) span.textContent = `${val}px`;
                    scheduleSave();
                    renderStyleLivePreview();
                });
            });

            card.querySelectorAll('.blk-color').forEach(col => {
                col.addEventListener('input', () => {
                    blk[col.dataset.prop] = col.value;
                    scheduleSave();
                    renderStyleLivePreview();
                });
            });

            card.querySelectorAll('.blk-sel').forEach(sel => {
                sel.addEventListener('change', () => {
                    blk[sel.dataset.prop] = sel.value;
                    scheduleSave();
                    renderStyleLivePreview();
                });
            });

            card.querySelectorAll('.blk-chk').forEach(chk => {
                chk.addEventListener('change', () => {
                    blk[chk.dataset.prop] = chk.checked;
                    scheduleSave();
                    renderStyleLivePreview();
                });
            });

            // Dropzone immagine blocco
            const dz = card.querySelector('.blk-img-dropzone');
            const fi = card.querySelector('.blk-img-file');
            if (dz && fi) {
                dz.addEventListener('click', () => fi.click());
                fi.addEventListener('change', (e) => {
                    readImageFileOptimized(e.target.files?.[0], (url) => {
                        blk.dataUrl = url;
                        saveData();
                        renderHeaderBlocksEditor();
                        renderStyleLivePreview();
                        showToast('Immagine caricata nel frontespizio!', 'success');
                    });
                    e.target.value = '';
                });
                dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
                dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
                dz.addEventListener('drop', (e) => {
                    e.preventDefault();
                    dz.classList.remove('dragover');
                    readImageFileOptimized(e.dataTransfer.files?.[0], (url) => {
                        blk.dataUrl = url;
                        saveData();
                        renderHeaderBlocksEditor();
                        renderStyleLivePreview();
                        showToast('Immagine caricata nel frontespizio!', 'success');
                    });
                });
            }

            const restoreBtn = card.querySelector('.blk-restore-mtb');
            if (restoreBtn) {
                restoreBtn.addEventListener('click', () => {
                    blk.dataUrl = '';
                    saveData();
                    renderHeaderBlocksEditor();
                    renderStyleLivePreview();
                    showToast('Ripristinato logo vettoriale MTB.', 'success');
                });
            }
        });
    }

    function renderBannerOrderEditor() {
        const bn = appData.banner;
        const labels = {
            label: { title: 'Etichetta (es. FERMATA)', prop: 'showLabel' },
            stopName: { title: 'Nome Fermata Evidenziata', prop: 'showStopName' },
            validity: { title: 'Testo Validità Orari', prop: 'showValidity' },
            tag: { title: 'Badge / Tag Linea', prop: 'showTag' }
        };
        const wrap = document.getElementById('banner-order-list');
        wrap.innerHTML = (bn.order || []).map((key, idx) => {
            const info = labels[key];
            if (!info) return '';
            const checked = bn[info.prop] !== false ? 'checked' : '';
            return `
              <div class="order-item-row">
                <label class="row" style="cursor:pointer;flex:1;">
                  <input type="checkbox" class="bn-ord-chk" data-prop="${info.prop}" ${checked} />
                  <span style="font-size:12.5px;font-weight:600;">${info.title}</span>
                </label>
                <div class="row" style="gap:3px;">
                  <button type="button" class="icon-btn bn-ord-move" data-idx="${idx}" data-dir="-1" ${idx === 0 ? 'disabled style="opacity:0.35;"' : ''}>↑</button>
                  <button type="button" class="icon-btn bn-ord-move" data-idx="${idx}" data-dir="1" ${idx === bn.order.length - 1 ? 'disabled style="opacity:0.35;"' : ''}>↓</button>
                </div>
              </div>`;
        }).join('');

        wrap.querySelectorAll('.bn-ord-chk').forEach(chk => {
            chk.addEventListener('change', () => {
                bn[chk.dataset.prop] = chk.checked;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        wrap.querySelectorAll('.bn-ord-move').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.idx);
                const dir = Number(btn.dataset.dir);
                const target = idx + dir;
                if (target < 0 || target >= bn.order.length) return;
                const [moved] = bn.order.splice(idx, 1);
                bn.order.splice(target, 0, moved);
                saveData();
                renderBannerOrderEditor();
                renderStyleLivePreview();
            });
        });
    }

    function syncStyleInputsFromState() {
        const st = appData.style;
        const bn = appData.banner;
        const ft = appData.footer;

        const bindRange = (id, val, unit, valElId) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.value = val;
            const lbl = document.getElementById(valElId);
            if (lbl) lbl.textContent = `${val}${unit}`;
        };

        // Tabella & Colori
        document.getElementById('st-font-select').value = st.fontFamily;
        bindRange('st-tableFontSize', st.tableFontSize, 'px', 'val-tableFontSize');
        bindRange('st-cellPaddingY', st.cellPaddingY, 'px', 'val-cellPaddingY');
        bindRange('st-borderWidth', st.borderWidth, 'px', 'val-borderWidth');
        bindRange('st-sheetScale', st.sheetScale, '%', 'val-sheetScale');
        bindRange('st-qrSize', st.qrSize, 'px', 'val-qrSize');

        ['headerBg', 'headerText', 'cellBg', 'cellText', 'stopColBg', 'stopColText', 'borderColor', 'zebraBg', 'emptyCellText', 'highlightBg', 'highlightText', 'highlightBorder'].forEach(prop => {
            const el = document.getElementById('st-' + prop);
            if (el) el.value = st[prop] || '#ffffff';
        });

        ['zebraEnabled', 'showSeiQui', 'boldHighlightTimes', 'tabularNums'].forEach(prop => {
            const el = document.getElementById('st-' + prop);
            if (el) el.checked = !!st[prop];
        });

        // Frontespizio
        renderHeaderBlocksEditor();

        // Banner
        document.getElementById('bn-show').checked = !!bn.show;
        document.getElementById('bn-showOnFullboard').checked = !!bn.showOnFullboard;
        document.getElementById('bn-layout').value = bn.layout || 'split';
        document.getElementById('bn-font').value = bn.fontFamily || 'inherit';
        document.getElementById('bn-bgColor').value = bn.bgColor || '#fef9c3';
        document.getElementById('bn-borderColor').value = bn.borderColor || '#d97706';
        bindRange('bn-borderWidth', bn.borderWidth ?? 1.5, 'px', 'val-bn-borderWidth');
        bindRange('bn-accentLeftWidth', bn.accentLeftWidth ?? 5, 'px', 'val-bn-accentLeftWidth');
        bindRange('bn-borderRadius', bn.borderRadius ?? 5, 'px', 'val-bn-borderRadius');
        bindRange('bn-paddingY', bn.paddingY ?? 8, 'px', 'val-bn-paddingY');

        document.getElementById('bn-validityText').value = bn.validityText || '';
        bindRange('bn-validitySize', bn.validitySize ?? 10.5, 'px', 'val-bn-validitySize');
        document.getElementById('bn-validityColor').value = bn.validityColor || '#374151';
        document.getElementById('bn-validityBold').checked = !!bn.validityBold;
        document.getElementById('bn-validityItalic').checked = bn.validityItalic !== false;

        document.getElementById('bn-labelText').value = bn.labelText || '';
        document.getElementById('bn-stopNamePrefix').value = bn.stopNamePrefix || '';
        bindRange('bn-labelSize', bn.labelSize ?? 9.5, 'px', 'val-bn-labelSize');
        document.getElementById('bn-labelColor').value = bn.labelColor || '#78350f';
        bindRange('bn-stopNameSize', bn.stopNameSize ?? 17, 'px', 'val-bn-stopNameSize');
        document.getElementById('bn-stopNameColor').value = bn.stopNameColor || '#111111';
        document.getElementById('bn-labelUppercase').checked = bn.labelUppercase !== false;
        document.getElementById('bn-stopNameUppercase').checked = !!bn.stopNameUppercase;

        document.getElementById('bn-tagCustomText').value = bn.tagCustomText || '';
        bindRange('bn-tagSize', bn.tagSize ?? 10, 'px', 'val-bn-tagSize');
        document.getElementById('bn-tagBg').value = bn.tagBg || '#d97706';
        document.getElementById('bn-tagTextColor').value = bn.tagTextColor || '#ffffff';

        renderBannerOrderEditor();

        // Footer & QR
        document.getElementById('ft-showQrCode').checked = !!ft.showQrCode;
        document.getElementById('ft-qrShowUrl').checked = ft.qrShowUrl !== false;
        document.getElementById('ft-showSignature').checked = !!ft.showSignature;
        document.querySelectorAll('#ft-qrPosition-group .seg-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.qrpos === (ft.qrPosition || 'left'));
        });
        document.getElementById('ft-qrTextLayout').value = ft.qrTextLayout || 'side';
        document.getElementById('ft-qrText').value = ft.qrText || '';
        document.getElementById('ft-qrTextFont').value = ft.qrTextFont || 'inherit';
        bindRange('ft-qrTextSize', ft.qrTextSize ?? 10, 'px', 'val-ft-qrTextSize');
        document.getElementById('ft-qrTextWeight').value = ft.qrTextWeight || '700';
        document.getElementById('ft-qrTextAlign').value = ft.qrTextAlign || 'auto';
        document.getElementById('ft-qrTextColor').value = ft.qrTextColor || '#111111';
        document.getElementById('ft-qrUrlColor').value = ft.qrUrlColor || '#4b5563';
        document.getElementById('ft-qrTextItalic').checked = !!ft.qrTextItalic;
        document.getElementById('ft-sigBrand').value = ft.sigBrand || '';
        document.getElementById('ft-sigTitle').value = ft.sigTitle || '';
        document.getElementById('ft-sigName').value = ft.sigName || '';
    }

    function renderStyleLivePreview() {
        const sampleRoute = appData.routes[0];
        if (!sampleRoute) return;
        const ori = uiState.stylePreviewOrientation;
        const pMode = uiState.stylePreviewMode || 'route';

        let html = '';
        if (pMode === 'multistop') {
            const stops = getAllIslandStops();
            const cap = stops.find(s => normStop(s) === 'capolinea pantelleria') || stops[0] || '';
            html = renderSheetHtml({ mode: 'multistop', highlightStop: cap, format: 'A4', orientation: ori, tableLayout: 'auto' });
        } else if (pMode === 'fullboard') {
            html = renderSheetHtml({ mode: 'fullboard', format: 'A4', orientation: ori, tableLayout: 'auto' });
        } else {
            const stops = getRouteUniqueStops(sampleRoute);
            const sampleStop = stops.find(s => normStop(s) === 'scauri') || stops[1] || stops[0] || '';
            html = renderSheetHtml({ mode: 'route', route: sampleRoute, direction: 'both', highlightStop: sampleStop, format: 'A4', orientation: ori, tableLayout: 'auto' });
        }

        const vp = document.getElementById('style-preview-viewport');
        const autoFitted = mountScaledSheets(vp, [html], 'A4', ori, 'fit');
        document.getElementById('style-autofit-badge').style.display = autoFitted ? 'inline-flex' : 'none';
    }

    /* =========================================================================
       11. GESTIONE CAMBIO TAB & COLLEGAMENTO EVENTI DOM
       ========================================================================= */
    function switchTab(tabName) {
        uiState.activeTab = tabName;
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
        document.querySelectorAll('.page-view').forEach(v => v.classList.toggle('active', v.id === `view-${tabName}`));

        if (tabName === 'single') {
            populateSingleControls();
            renderSinglePreview();
        } else if (tabName === 'batch') {
            populateBatchControls();
            renderBatchPreview();
        } else if (tabName === 'editor') {
            renderEditorRoutesList();
            renderEditorActiveRoute();
            renderAllStopsDirectory();
            renderQrManager();
        } else if (tabName === 'style') {
            renderStylePresetsGrid();
            syncStyleInputsFromState();
            renderStyleLivePreview();
        }
    }

    function bindAllEvents() {
        document.getElementById('topbar-logo-slot').innerHTML = DEFAULT_MTB_SVG;

        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', () => switchTab(tab.dataset.tab));
        });

        document.getElementById('modal-cancel').addEventListener('click', closeConfirmModal);
        document.getElementById('custom-modal').addEventListener('click', (e) => {
            if (e.target.id === 'custom-modal') closeConfirmModal();
        });
        document.getElementById('modal-confirm').addEventListener('click', () => {
            const cb = modalConfirmCb;
            closeConfirmModal();
            if (typeof cb === 'function') cb();
        });

        /* --- EVENTI PAGINA 1 (STAMPA SINGOLA) --- */
        document.querySelectorAll('#single-mode-pills .mode-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.singleMode = btn.dataset.mode;
                document.querySelectorAll('#single-mode-pills .mode-pill').forEach(b => b.classList.toggle('active', b === btn));
                populateSingleControls();
                renderSinglePreview();
            });
        });

        document.getElementById('single-route-select').addEventListener('change', (e) => {
            uiState.singleRouteId = e.target.value;
            const r = appData.routes.find(x => x.id === uiState.singleRouteId);
            const stops = r ? getRouteUniqueStops(r) : [];
            uiState.singleStop = stops[1] || stops[0] || '';
            populateSingleControls();
            renderSinglePreview();
        });

        document.getElementById('single-dir-select').addEventListener('change', (e) => {
            uiState.singleDirection = e.target.value;
            renderSinglePreview();
        });

        document.getElementById('single-stop-select').addEventListener('change', (e) => {
            uiState.singleStop = e.target.value;
            renderSinglePreview();
        });

        document.getElementById('single-global-stop-select').addEventListener('change', (e) => {
            uiState.singleGlobalStop = e.target.value;
            renderSinglePreview();
        });

        document.querySelectorAll('#single-format-grid .format-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.singleFormat = btn.dataset.fmt;
                uiState.singleOrientation = btn.dataset.ori;
                document.querySelectorAll('#single-format-grid .format-btn').forEach(b => b.classList.toggle('active', b === btn));
                renderSinglePreview();
            });
        });

        document.getElementById('single-table-layout').addEventListener('change', (e) => {
            uiState.singleTableLayout = e.target.value;
            renderSinglePreview();
        });

        document.querySelectorAll('#single-zoom-group .zoom-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.singleZoom = btn.dataset.zoom;
                document.querySelectorAll('#single-zoom-group .zoom-btn').forEach(b => b.classList.toggle('active', b === btn));
                renderSinglePreview();
            });
        });

        document.getElementById('quick-preset-select').addEventListener('change', (e) => {
            if (STYLE_PRESETS[e.target.value]) applyStylePreset(e.target.value);
        });

        document.getElementById('btn-cycle-style').addEventListener('click', () => {
            const keys = Object.keys(STYLE_PRESETS);
            const curIdx = keys.indexOf(appData.style.id);
            const nextKey = keys[(curIdx + 1) % keys.length];
            applyStylePreset(nextKey);
        });

        document.getElementById('btn-goto-style').addEventListener('click', () => switchTab('style'));

        document.getElementById('btn-print-single').addEventListener('click', () => {
            triggerNativePrint([getSingleSheetHtml()], uiState.singleFormat, uiState.singleOrientation);
        });

        document.getElementById('btn-print-single-popup').addEventListener('click', () => {
            triggerCleanPopupPrint(
                [getSingleSheetHtml()],
                uiState.singleFormat,
                uiState.singleOrientation,
                `Orario MTB Pantelleria - ${uiState.singleStop || 'Stampa'}`
            );
        });

        /* --- EVENTI PAGINA 2 (BATCH) --- */
        document.querySelectorAll('#batch-mode-tabs .subtab').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.batchMode = btn.dataset.bmode;
                document.querySelectorAll('#batch-mode-tabs .subtab').forEach(b => b.classList.toggle('active', b === btn));
                populateBatchControls();
                renderBatchPreview();
            });
        });

        document.getElementById('batch-route-select').addEventListener('change', (e) => {
            uiState.batchRouteId = e.target.value;
            initBatchDefaultSelection();
            populateBatchControls();
            renderBatchPreview();
        });

        document.getElementById('batch-dir-select').addEventListener('change', (e) => {
            uiState.batchDirection = e.target.value;
            renderBatchPreview();
        });

        document.getElementById('batch-select-all').addEventListener('click', () => {
            document.querySelectorAll('#batch-checklist input[type="checkbox"]').forEach(cb => {
                cb.checked = true;
                uiState.batchSelectedKeys.add(cb.dataset.bkey);
            });
            renderBatchPreview();
        });

        document.getElementById('batch-select-none').addEventListener('click', () => {
            document.querySelectorAll('#batch-checklist input[type="checkbox"]').forEach(cb => {
                cb.checked = false;
                uiState.batchSelectedKeys.delete(cb.dataset.bkey);
            });
            renderBatchPreview();
        });

        document.getElementById('batch-select-interm').addEventListener('click', () => {
            document.querySelectorAll('#batch-checklist input[type="checkbox"]').forEach(cb => {
                const isCap = cb.dataset.cap === '1';
                cb.checked = !isCap;
                if (cb.checked) uiState.batchSelectedKeys.add(cb.dataset.bkey);
                else uiState.batchSelectedKeys.delete(cb.dataset.bkey);
            });
            renderBatchPreview();
        });

        document.querySelectorAll('#batch-format-grid .format-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.batchFormat = btn.dataset.fmt;
                uiState.batchOrientation = btn.dataset.ori;
                document.querySelectorAll('#batch-format-grid .format-btn').forEach(b => b.classList.toggle('active', b === btn));
                renderBatchPreview();
            });
        });

        document.getElementById('batch-table-layout').addEventListener('change', (e) => {
            uiState.batchTableLayout = e.target.value;
            renderBatchPreview();
        });

        document.querySelectorAll('#batch-zoom-group .zoom-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.batchZoom = btn.dataset.zoom;
                document.querySelectorAll('#batch-zoom-group .zoom-btn').forEach(b => b.classList.toggle('active', b === btn));
                renderBatchPreview();
            });
        });

        document.getElementById('btn-print-batch').addEventListener('click', () => {
            triggerNativePrint(buildBatchSheetsArray(), uiState.batchFormat, uiState.batchOrientation);
        });

        document.getElementById('btn-print-batch-popup').addEventListener('click', () => {
            triggerCleanPopupPrint(
                buildBatchSheetsArray(),
                uiState.batchFormat,
                uiState.batchOrientation,
                'Pacchetto Stampa Fermate - MTB Pantelleria'
            );
        });

        /* --- EVENTI PAGINA 3 (EDITOR TRATTE, ELENCO FERMATE & QR) --- */
        document.querySelectorAll('#editor-subtabs .subtab').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.editorSubtab = btn.dataset.esub;
                document.querySelectorAll('#editor-subtabs .subtab').forEach(b => b.classList.toggle('active', b === btn));
                document.getElementById('esub-routes').style.display = uiState.editorSubtab === 'routes' ? 'block' : 'none';
                document.getElementById('esub-stops').style.display = uiState.editorSubtab === 'stops' ? 'block' : 'none';
                document.getElementById('esub-qr').style.display = uiState.editorSubtab === 'qr' ? 'block' : 'none';
                if (uiState.editorSubtab === 'stops') renderAllStopsDirectory();
                if (uiState.editorSubtab === 'qr') renderQrManager();
            });
        });

        document.querySelectorAll('#ed-dir-tabs .subtab').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.editorDir = btn.dataset.edir;
                document.querySelectorAll('#ed-dir-tabs .subtab').forEach(b => b.classList.toggle('active', b === btn));
                renderEditorActiveRoute();
            });
        });

        document.getElementById('ed-route-name').addEventListener('input', (e) => {
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            r.name = e.target.value;
            document.getElementById('editor-current-route-heading').textContent = `Modifica: ${r.name}`;
            renderEditorRoutesList();
            scheduleSave();
        });

        document.getElementById('ed-route-qr').addEventListener('input', (e) => {
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            r.qrUrl = e.target.value.trim();
            scheduleSave();
        });

        document.getElementById('ed-route-legend').addEventListener('input', (e) => {
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            r.legend = e.target.value;
            scheduleSave();
        });

        document.getElementById('ed-dir-title').addEventListener('input', (e) => {
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            r[uiState.editorDir].title = e.target.value;
            scheduleSave();
        });

        document.getElementById('ed-dir-triplabel').addEventListener('input', (e) => {
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            r[uiState.editorDir].tripLabel = e.target.value;
            scheduleSave();
        });

        document.getElementById('btn-route-stops-upper').addEventListener('click', () => {
            const changed = transformAllStops(s => s.toLocaleUpperCase('it-IT'), uiState.editorRouteId);
            saveData();
            renderEditorActiveRoute();
            populateSingleControls();
            populateBatchControls();
            showToast(changed ? `Convertite ${changed} fermate della tratta in MAIUSCOLO!` : 'Tutte le fermate della tratta sono già in maiuscolo.', 'success');
        });

        document.getElementById('btn-add-stop').addEventListener('click', () => {
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            const dirObj = r[uiState.editorDir];
            dirObj.stops.push({ name: 'Nuova Fermata', times: dirObj.trips.map(() => '') });
            saveData();
            renderEditorActiveRoute();
            renderEditorRoutesList();
            showToast('Nuova fermata aggiunta.', 'success');
        });

        document.getElementById('btn-add-trip').addEventListener('click', () => {
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            const dirObj = r[uiState.editorDir];
            dirObj.trips.push(String(dirObj.trips.length + 1));
            dirObj.stops.forEach(s => s.times.push(''));
            saveData();
            renderEditorActiveRoute();
            renderEditorRoutesList();
            showToast('Nuova corsa aggiunta.', 'success');
        });

        document.getElementById('btn-add-route').addEventListener('click', () => {
            const newId = 'linea-' + Date.now();
            appData.routes.push({
                id: newId,
                name: 'Nuova Linea Pantelleria',
                legend: '',
                qrUrl: '',
                andata: {
                    title: 'Nuova Linea - Andata',
                    tripLabel: 'Corsa Andata n°',
                    trips: ['1', '2'],
                    stops: [
                        { name: 'Capolinea Pantelleria', times: ['08:00', '14:00'] },
                        { name: 'Fermata Intermedia', times: ['08:15', '14:15'] },
                        { name: 'Capolinea Destinazione', times: ['08:30', '14:30'] }
                    ]
                },
                ritorno: {
                    title: 'Nuova Linea - Ritorno',
                    tripLabel: 'Corsa Ritorno n°',
                    trips: ['1', '2'],
                    stops: [
                        { name: 'Capolinea Destinazione', times: ['08:35', '14:35'] },
                        { name: 'Fermata Intermedia', times: ['08:50', '14:50'] },
                        { name: 'Capolinea Pantelleria', times: ['09:05', '15:05'] }
                    ]
                }
            });
            uiState.editorRouteId = newId;
            saveData();
            renderEditorRoutesList();
            renderEditorActiveRoute();
            showToast('Nuova tratta creata!', 'success');
        });

        document.getElementById('btn-dup-route').addEventListener('click', () => {
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            const clone = JSON.parse(JSON.stringify(r));
            clone.id = 'linea-' + Date.now();
            clone.name = r.name + ' (Copia)';
            appData.routes.push(clone);
            uiState.editorRouteId = clone.id;
            saveData();
            renderEditorRoutesList();
            renderEditorActiveRoute();
            showToast('Tratta duplicata!', 'success');
        });

        document.getElementById('btn-del-route').addEventListener('click', () => {
            if (appData.routes.length <= 1) {
                showToast('Impossibile eliminare l\'unica tratta rimasta.', 'error');
                return;
            }
            const r = appData.routes.find(x => x.id === uiState.editorRouteId);
            if (!r) return;
            openConfirmModal(
                'Elimina Tratta',
                `Vuoi davvero eliminare "${r.name}" con tutti i suoi orari di andata e ritorno?`,
                () => {
                    appData.routes = appData.routes.filter(x => x.id !== r.id);
                    uiState.editorRouteId = appData.routes[0]?.id || '';
                    saveData();
                    renderEditorRoutesList();
                    renderEditorActiveRoute();
                    showToast('Tratta eliminata.', 'info');
                },
                'Elimina',
                true
            );
        });

        // Elenco Fermate Globale
        document.getElementById('stops-search-input').addEventListener('input', (e) => {
            uiState.stopsFilter = e.target.value;
            renderAllStopsDirectory();
        });

        document.getElementById('btn-stops-all-upper').addEventListener('click', () => {
            const changed = transformAllStops(s => s.toLocaleUpperCase('it-IT'));
            saveData();
            renderAllStopsDirectory();
            renderEditorActiveRoute();
            populateSingleControls();
            populateBatchControls();
            showToast(changed ? `Tutte le fermate convertite in MAIUSCOLO (${changed} aggiornamenti)!` : 'Tutte le fermate sono già in MAIUSCOLO.', 'success');
        });

        document.getElementById('btn-stops-all-title').addEventListener('click', () => {
            const changed = transformAllStops(s => toTitleCaseIt(s));
            saveData();
            renderAllStopsDirectory();
            renderEditorActiveRoute();
            populateSingleControls();
            populateBatchControls();
            showToast(changed ? `Fermate formattate con Prima Lettera Maiuscola.` : 'Nessuna modifica necessaria.', 'success');
        });

        // QR Globale & filtro fermate
        document.getElementById('qr-global-url').addEventListener('input', (e) => {
            appData.qr.globalUrl = e.target.value.trim() || DEFAULT_QR_URL;
            document.getElementById('qr-global-mini').innerHTML = generateQrSvg(appData.qr.globalUrl);
            scheduleSave();
        });

        document.getElementById('qr-stop-search').addEventListener('input', (e) => {
            uiState.qrStopFilter = e.target.value;
            renderQrStopsList();
        });

        // Export / Import / Reset JSON
        document.getElementById('btn-export-json').addEventListener('click', () => {
            const blob = new Blob([JSON.stringify(appData, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `mtb-pantelleria-orari-backup-${new Date().toISOString().slice(0, 10)}.json`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
            showToast('Backup JSON esportato correttamente!', 'success');
        });

        document.getElementById('btn-import-json').addEventListener('click', () => {
            document.getElementById('import-json-file').click();
        });

        document.getElementById('import-json-file').addEventListener('change', (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const parsed = JSON.parse(reader.result);
                    if (!Array.isArray(parsed.routes) || !parsed.routes.length) {
                        throw new Error('Struttura tratte non valida');
                    }
                    appData = migrateAndMergeData(parsed);
                    saveData();
                    uiState.singleRouteId = appData.routes[0].id;
                    uiState.batchRouteId = appData.routes[0].id;
                    uiState.editorRouteId = appData.routes[0].id;
                    uiState.expandedHeaderBlockId = appData.header.blocks[0]?.id || null;
                    initBatchDefaultSelection();
                    switchTab(uiState.activeTab);
                    showToast('Backup JSON importato con successo!', 'success');
                } catch (err) {
                    showToast('File JSON non valido: ' + err.message, 'error');
                }
                e.target.value = '';
            };
            reader.readAsText(file);
        });

        document.getElementById('btn-reset-defaults').addEventListener('click', () => {
            openConfirmModal(
                'Ripristina Dati Predefiniti (14 Settembre 2026)',
                'Tutte le modifiche locali a tratte, orari, link QR, frontespizio, banner e stile verranno sovrascritte con i dati ufficiali iniziali. Continuare?',
                () => {
                    appData = getDefaultData();
                    saveData();
                    uiState.singleRouteId = appData.routes[0].id;
                    uiState.singleStop = 'Scauri';
                    uiState.batchRouteId = appData.routes[0].id;
                    uiState.editorRouteId = appData.routes[0].id;
                    uiState.expandedHeaderBlockId = appData.header.blocks[0]?.id || null;
                    initBatchDefaultSelection();
                    switchTab(uiState.activeTab);
                    showToast('Dati ufficiali del 14 Settembre 2026 ripristinati!', 'success');
                },
                'Ripristina Tutto',
                true
            );
        });

        /* --- EVENTI PAGINA 4 (STILE, FRONTESPIZIO, BANNER & FOOTER/QR) --- */
        document.querySelectorAll('#style-subtabs .subtab').forEach(btn => {
            btn.addEventListener('click', () => {
                uiState.styleSubtab = btn.dataset.ssub;
                document.querySelectorAll('#style-subtabs .subtab').forEach(b => b.classList.toggle('active', b === btn));
                ['presets', 'header', 'banner', 'footer'].forEach(k => {
                    document.getElementById(`ssub-${k}`).style.display = uiState.styleSubtab === k ? 'flex' : 'none';
                });
            });
        });

        const onStyleModified = () => {
            appData.style.id = 'custom';
            appData.style.bwMode = false;
            renderStylePresetsGrid();
            scheduleSave();
            renderStyleLivePreview();
        };

        document.getElementById('st-font-select').addEventListener('change', (e) => {
            appData.style.fontFamily = e.target.value;
            onStyleModified();
        });

        [
            ['st-tableFontSize', 'tableFontSize', 'px', 'val-tableFontSize'],
            ['st-cellPaddingY', 'cellPaddingY', 'px', 'val-cellPaddingY'],
            ['st-borderWidth', 'borderWidth', 'px', 'val-borderWidth'],
            ['st-sheetScale', 'sheetScale', '%', 'val-sheetScale'],
            ['st-qrSize', 'qrSize', 'px', 'val-qrSize']
        ].forEach(([elId, prop, unit, lblId]) => {
            document.getElementById(elId).addEventListener('input', (e) => {
                const num = Number(e.target.value);
                appData.style[prop] = num;
                const lbl = document.getElementById(lblId);
                if (lbl) lbl.textContent = `${num}${unit}`;
                onStyleModified();
            });
        });

        ['headerBg', 'headerText', 'cellBg', 'cellText', 'stopColBg', 'stopColText', 'borderColor', 'zebraBg', 'emptyCellText', 'highlightBg', 'highlightText', 'highlightBorder'].forEach(prop => {
            document.getElementById('st-' + prop).addEventListener('input', (e) => {
                appData.style[prop] = e.target.value;
                onStyleModified();
            });
        });

        ['zebraEnabled', 'showSeiQui', 'boldHighlightTimes', 'tabularNums'].forEach(prop => {
            document.getElementById('st-' + prop).addEventListener('change', (e) => {
                appData.style[prop] = e.target.checked;
                onStyleModified();
            });
        });

        // Frontespizio Modulare
        document.getElementById('btn-hd-add-image').addEventListener('click', () => {
            const newBlk = {
                id: 'blk-img-' + Date.now(),
                type: 'image',
                label: 'Logo Comune / Extra',
                zone: 'center',
                visible: true,
                isDefaultMtb: false,
                dataUrl: '',
                height: 52,
                maxWidth: 200,
                caption: '',
                captionSize: 8.5,
                captionColor: '#374151'
            };
            appData.header.blocks.push(newBlk);
            uiState.expandedHeaderBlockId = newBlk.id;
            saveData();
            renderHeaderBlocksEditor();
            renderStyleLivePreview();
            showToast('Nuovo blocco Immagine/Logo aggiunto! Carica il file.', 'success');
        });

        document.getElementById('btn-hd-add-contacts').addEventListener('click', () => {
            const newBlk = {
                id: 'blk-txt-' + Date.now(),
                type: 'text',
                label: 'Contatti Azienda',
                zone: 'center',
                visible: true,
                align: 'center',
                fontSize: 9.5,
                headingColor: '#111111',
                textColor: '#222222',
                boldHeading: true,
                showBorder: false,
                heading: 'Contatti & Info Passeggeri',
                body: 'Tel: 0923 000000\nEmail: info@marsalatravelbus.it'
            };
            appData.header.blocks.push(newBlk);
            uiState.expandedHeaderBlockId = newBlk.id;
            saveData();
            renderHeaderBlocksEditor();
            renderStyleLivePreview();
            showToast('Sezione Contatti aggiunta al frontespizio!', 'success');
        });

        document.getElementById('btn-hd-add-text').addEventListener('click', () => {
            const newBlk = {
                id: 'blk-txt-' + Date.now(),
                type: 'text',
                label: 'Sezione Testo Libero',
                zone: 'right',
                visible: true,
                align: 'right',
                fontSize: 10,
                headingColor: '#111111',
                textColor: '#374151',
                boldHeading: true,
                showBorder: true,
                heading: 'Avviso Importante',
                body: 'Testo informativo personalizzato'
            };
            appData.header.blocks.push(newBlk);
            uiState.expandedHeaderBlockId = newBlk.id;
            saveData();
            renderHeaderBlocksEditor();
            renderStyleLivePreview();
            showToast('Sezione Testo aggiunta al frontespizio!', 'success');
        });

        document.getElementById('hd-borderBottom').addEventListener('change', (e) => {
            appData.header.borderBottom = e.target.checked;
            scheduleSave();
            renderStyleLivePreview();
        });

        ['left', 'center', 'right'].forEach(z => {
            document.getElementById(`hd-stack-${z}`).addEventListener('change', (e) => {
                appData.header.zoneStacking[z] = e.target.value;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        document.getElementById('btn-hd-reset-blocks').addEventListener('click', () => {
            openConfirmModal(
                'Ripristina Frontespizio',
                'Vuoi ripristinare i 3 blocchi predefiniti del frontespizio (Logo MTB, Dati Aziendali, Titolo)?',
                () => {
                    appData.header = getDefaultHeader();
                    uiState.expandedHeaderBlockId = appData.header.blocks[0]?.id || null;
                    saveData();
                    renderHeaderBlocksEditor();
                    renderStyleLivePreview();
                    showToast('Frontespizio ripristinato.', 'info');
                },
                'Ripristina',
                false
            );
        });

        // Banner Fermata
        ['show', 'showOnFullboard', 'validityBold', 'validityItalic', 'labelUppercase', 'stopNameUppercase'].forEach(prop => {
            document.getElementById('bn-' + prop).addEventListener('change', (e) => {
                appData.banner[prop] = e.target.checked;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        document.getElementById('bn-layout').addEventListener('change', (e) => {
            appData.banner.layout = e.target.value;
            scheduleSave();
            renderStyleLivePreview();
        });

        document.getElementById('bn-font').addEventListener('change', (e) => {
            appData.banner.fontFamily = e.target.value;
            scheduleSave();
            renderStyleLivePreview();
        });

        ['bgColor', 'borderColor', 'validityColor', 'labelColor', 'stopNameColor', 'tagBg', 'tagTextColor'].forEach(prop => {
            document.getElementById('bn-' + prop).addEventListener('input', (e) => {
                appData.banner[prop] = e.target.value;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        ['validityText', 'labelText', 'stopNamePrefix', 'tagCustomText'].forEach(prop => {
            document.getElementById('bn-' + prop).addEventListener('input', (e) => {
                appData.banner[prop] = e.target.value;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        [
            ['bn-borderWidth', 'borderWidth', 'px', 'val-bn-borderWidth'],
            ['bn-accentLeftWidth', 'accentLeftWidth', 'px', 'val-bn-accentLeftWidth'],
            ['bn-borderRadius', 'borderRadius', 'px', 'val-bn-borderRadius'],
            ['bn-paddingY', 'paddingY', 'px', 'val-bn-paddingY'],
            ['bn-validitySize', 'validitySize', 'px', 'val-bn-validitySize'],
            ['bn-labelSize', 'labelSize', 'px', 'val-bn-labelSize'],
            ['bn-stopNameSize', 'stopNameSize', 'px', 'val-bn-stopNameSize'],
            ['bn-tagSize', 'tagSize', 'px', 'val-bn-tagSize']
        ].forEach(([elId, prop, unit, lblId]) => {
            document.getElementById(elId).addEventListener('input', (e) => {
                const num = Number(e.target.value);
                appData.banner[prop] = num;
                const lbl = document.getElementById(lblId);
                if (lbl) lbl.textContent = `${num}${unit}`;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        // Footer & QR
        ['showQrCode', 'qrShowUrl', 'showSignature', 'qrTextItalic'].forEach(prop => {
            document.getElementById('ft-' + prop).addEventListener('change', (e) => {
                appData.footer[prop] = e.target.checked;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        document.querySelectorAll('#ft-qrPosition-group .seg-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                appData.footer.qrPosition = btn.dataset.qrpos;
                document.querySelectorAll('#ft-qrPosition-group .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        ['qrTextLayout', 'qrTextFont', 'qrTextWeight', 'qrTextAlign'].forEach(prop => {
            document.getElementById('ft-' + prop).addEventListener('change', (e) => {
                appData.footer[prop] = e.target.value;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        ['qrText', 'sigBrand', 'sigTitle', 'sigName'].forEach(prop => {
            document.getElementById('ft-' + prop).addEventListener('input', (e) => {
                appData.footer[prop] = e.target.value;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        ['qrTextColor', 'qrUrlColor'].forEach(prop => {
            document.getElementById('ft-' + prop).addEventListener('input', (e) => {
                appData.footer[prop] = e.target.value;
                scheduleSave();
                renderStyleLivePreview();
            });
        });

        document.getElementById('ft-qrTextSize').addEventListener('input', (e) => {
            const num = Number(e.target.value);
            appData.footer.qrTextSize = num;
            document.getElementById('val-ft-qrTextSize').textContent = `${num}px`;
            scheduleSave();
            renderStyleLivePreview();
        });

        // Anteprima Pagina 4
        document.getElementById('style-preview-mode').addEventListener('change', (e) => {
            uiState.stylePreviewMode = e.target.value;
            renderStyleLivePreview();
        });

        document.getElementById('style-preview-orient').addEventListener('change', (e) => {
            uiState.stylePreviewOrientation = e.target.value;
            renderStyleLivePreview();
        });

        let resizeTimeout = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                if (uiState.activeTab === 'single' && uiState.singleZoom === 'fit') renderSinglePreview();
                if (uiState.activeTab === 'batch' && uiState.batchZoom === 'fit') renderBatchPreview();
                if (uiState.activeTab === 'style') renderStyleLivePreview();
            }, 140);
        });
    }

    /* =========================================================================
       12. AVVIO APPLICAZIONE
       ========================================================================= */
    function init() {
        initBatchDefaultSelection();
        bindAllEvents();
        populateSingleControls();
        renderSinglePreview();
    }

    window.addEventListener('DOMContentLoaded', init);
})();
