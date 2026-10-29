# Madinet Noor IoT Command Center

Functional buildless application. Serve `dist` using any static HTTP server, for example `python -m http.server 4173 --directory dist`, then open http://localhost:4173.

Includes all nine pages, original uploaded plan and 16-category legend, pan/zoom and selectable markers, zone filtering, historical periods, alarm acknowledgment, animated CCTV demo scenes, utility gauges, CSV export, pause/resume, and local simulated controls. Saved acknowledgments and controls use browser localStorage.

All readings, positions, alerts and CCTV scenes are simulated. Markers are conceptual, not surveyed GIS coordinates. The original legend is authoritative; the separately uploaded detailed image uses different numeric annotations and is retained as an asset, not used to redefine the 16 categories.

`dist/telemetry.js` defines the replaceable adapter boundary. Connect an authenticated server/API or WebSocket provider there for real telemetry. Production controls require server authorization, an audit trail and device acknowledgments. Demo controls only save browser state. No secrets or sensor credentials belong in client files.

No package installation or compilation required. Source and deployable application are both included.

System workspaces now use distinct visuals: CCTV camera wall and detection timeline; access gates, traffic bars and credential donut; parking bay grid; adaptive-lighting corridor and energy comparison; water reservoir distribution and flow curves; electrical single-line diagram and demand/solar chart; landscape moisture cards and watering schedule; waste capacity bins, collection route and composition bars. Branding is Madinet Noor. Transparent partner logos render directly on navy, with a white AVEVA display treatment.


The dedicated Masterplan tab uses the original uploaded plan photo, all 46 numbered locations, the 16-category explorer, connected-infrastructure links, annotation distribution chart, alarms and a unit-type selection panel. Overview links directly to Masterplan.


Usability update: saved dark/light mode, theme-aware CSS presentation of the original plan, compact header, larger labels and alarms, keyboard-focusable KPI/chart/reading drill-downs, alarm and workflow details. Map markers retain their source image alignment. Theme selection is saved in browser localStorage.


Reference-based scenes for Access Control, Parking, Water and Electricity are fitted into their existing panels. UI readouts are HTML/SVG hover cards, not printed into images. Parking includes 64 interactive photo bays with separate sample and citywide occupancy labels. Gates use saved simulated state; water and electricity detail cards use the normalized snapshot. Scene images are constrained to panel width and viewport height.


CCTV uses the uploaded CCTV VIDEO.mp4 as one shared, muted, looping playback source. Six selectable camera crops are drawn from the 3x3 montage; the full nine-pane mosaic remains available. Playback, seeking, camera selection, map search/zoom, district scope and local simulated event reviews are supported. Names, positions and events are demo labels, not actual video analysis or live CCTV.


Smart Buildings and Emergency & Fire Safety are provided by operations.js through OperationsAdapter. Buildings support type/search/district filters, selected-building metrics, floor inspection and subsystem views. Emergency incidents support local acknowledgment and simulated team assignment; no emergency services are contacted. EV consumption uses scoped station totals and electricity history periods. Replace OperationsAdapter reads and local demo command persistence with authenticated sensor/BMS/fire/charger APIs for real integration.


2026-10-28 workspace update: top navigation; browser-frame Monitor/Analytics/EV views; 108 modeled assets across 7 facility types (60 residential blocks, 24 villa clusters, 8 retail centers, 6 office buildings, 4 schools, 3 clinics, 3 community facilities). This is a simulation portfolio, not a verified Madinet Noor building register. District parking capacities total 640 with distinct modeled occupancies. Passageway lighting uses 304 modeled 12 W LEDs with night/PIR logic and a 20-second demo timeout. Browser visual QA was unavailable because the local browser automation sandbox failed to start; syntax and model/interaction logic checks passed.


Waste categories update: Residential, Commercial and Public service gauges select independent modeled bin counts, fill levels, collections, tonnage, routes and composition. District scoping and browser-local collection scheduling are supported. Parking uses readable independent monitor/analytics views and a proportional photo/SVG bay frame. Automatic whole-workspace zoom was removed. Script and interaction-logic checks passed; visual browser QA remains unavailable because the browser process cannot start.


Water services update: standalone Irrigation navigation is merged into Water Monitoring as Smart Water Network, alongside Potable Water. Legacy Irrigation/Smart Water Network links redirect to the irrigation service. Potable zones cover residential, malls and schools; all readings remain simulated. Existing filters move into the header instead of a duplicate title strip. Street-light scene/device controls/analytics are separate bounded views. Parking presets and multi-selects now use explicit state and reset conflicting global district scope. All script checks and model/handler tests passed; browser visual QA was blocked by local preview process startup failure.


Water image-design update: two distinct generated illustrative aerial network backdrops now match the supplied reference direction: green irrigation routes/sprinklers and cyan potable pipes/reservoirs. UI panels overlay the full-width scene, and the selected-zone floating telemetry card remains functional HTML. Generated imagery is illustrative and does not claim surveyed Madinet Noor infrastructure. The two scene assets were generated with the built-in image tool from the user-provided reference; no text, charts or UI controls are baked into the images. Asset/reading/syntax checks passed. Browser visual QA remains unavailable in this environment.


Access Control replacement: 24 simulated access points split into 4 main gates, 12 residential, 5 commercial and 3 facilities; filters, gate commands, camera selector, events, period trends, type breakdown and ranking are functional. Reference camera scenes are generated still images explicitly labeled demo; no live feeds are claimed. Water scenes now cover the entire water content area with translucent functional overlays. Logic and script checks passed; browser visual verification remains unavailable due local process startup failure.


Latest update: compact building pins; inline header controls; full Electricity background with transparent overlays; district-specific Parking vehicles and bay colors; Passageway Sensors dashboard with modeled PIR/ambient channels and night/motion controls. Telemetry is simulated.

Traffic Monitoring: unified citywide Wi-Fi, three electric bus routes with Cairo-time departures and modeled batteries, aggregate city app services. Access Control: four independent camera/plate/gate simulation cycles, approved and denied session counts, per-gate bounded event histories and supplied still image demo. Global Pause freezes simulation. All data remain simulated; adapters can be connected later.

Public reference redesign: Smart Lighting citywide map, district lighting controls, street activity and trends; Traffic & Mobility citywide connectivity, route map layers, bus schedule tabs, city application metrics and incidents. All operational values remain simulated.

Smart Buildings reference refresh: district overview, five category groups over existing seven modeled building types, eight calculated KPIs, searchable filtered city map, energy/HVAC/indoor-environment/occupancy panels and maintenance alarms. Traffic title and coverage visual removed.

Shared trend interactions: glow on chart lines, data-point highlighting, labeled tooltips and keyboard focus, bar highlighting across operational pages and Overview sparklines. Existing reading labels retained; illustrative samples are identified without inventing values.
