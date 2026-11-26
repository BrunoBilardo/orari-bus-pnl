(function (global) {
    'use strict';

    const MTB_SVG = `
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

    const OFFICIAL_ROUTES = [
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
    ];

    global.TPL_SHARED_DATA = {
        defaultQrUrl: 'https://pantelleria.comune.digital/trasporti-dal-15-giugno',
        defaultViewerUrl: 'https://brunobilardo.github.io/orari-bus-pnl/orari.html',
        validityText: 'Orario linee in vigore dal 14 settembre 2026 dal lunedì al sabato escluso i festivi',
        mtbSvg: MTB_SVG,
        routes: OFFICIAL_ROUTES,
        getDefaultRoutesClone: function () {
            return JSON.parse(JSON.stringify(OFFICIAL_ROUTES));
        }
    };
})(window);
