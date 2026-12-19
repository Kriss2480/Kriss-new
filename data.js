// MINI R56 (2006-2013) module & coding catalogue
// Covers R55 Clubman, R56 Hatch, R57 Convertible, R58 Coupe, R59 Roadster,
// R60 Countryman and R61 Paceman where the same electronics apply.
window.R56_MODULES = [
 {code:"DME",name:"Engine ECU",variants:"MEV17.2 (N14, 2006-2010) / MEVD17.2 (N18, 2010-2013)",bus:"PT-CAN",notes:"Cooper S 1.6 turbo. Generic OBD2 reads live data and P-codes. Full BMW fault memory, adaptations and coding need ISTA/INPA or a BMW-specific tool.",coding:["Idle speed raise (some calibrations)","Sport button throttle mapping is calibration, not coding","Speed limiter value (market dependent)"]},
 {code:"EGS",name:"Automatic gearbox",variants:"GA6F21WA (Aisin 6-speed auto)",bus:"PT-CAN",notes:"Only on automatic cars. Manual cars have no EGS.",coding:["Shift paddles retrofit enable","Gear display in cluster (with KOMBI coding)"]},
 {code:"DSC",name:"ABS / stability control",variants:"MK60E5",bus:"PT-CAN",notes:"ABS, ASC/DTC, hill assist, tyre pressure (RPA) via wheel speeds.",coding:["DTC start mode memory (market dependent)","Tyre pressure monitoring type RPA/RDC","Hill assist on/off"]},
 {code:"EPS",name:"Electric power steering",variants:"ZF EPS",bus:"PT-CAN",notes:"Steering angle is in SZL; EPS stores assist curve.",coding:["Steering assist characteristic (normal/sport)"]},
 {code:"CAS",name:"Car access system",variants:"CAS3 / CAS3+",bus:"K-CAN / PT-CAN",notes:"Keys, immobiliser (EWS), start authorisation, comfort access.",coding:["Comfort access options","Key memory settings","Engine start with clutch/brake requirement","Acoustic lock/unlock confirmation (with alarm)"]},
 {code:"FRM",name:"Footwell module",variants:"FRM2 / FRM3 (later cars)",bus:"K-CAN",notes:"Lights, windows, mirrors. FRM3 is known for corruption after battery disconnect - back up before coding.",coding:["Daytime running lights on/off and type","Welcome lights","Follow-me-home lights duration","One-touch window close","Comfort closing with fob","Bulb check disable for LED conversions (front/rear/indicators/plate)","Angel eye / sidelight voltage","Fog light cornering","Mirror fold on lock (with powerfold mirrors)","Rain sensor / auto lights sensitivity"]},
 {code:"JBE",name:"Junction box electronics",variants:"JBBF (JBE)",bus:"K-CAN",notes:"Wipers, washers, central locking, fuel pump relay logic, power distribution.",coding:["Wiper interval / rain sensor behaviour","Central locking auto-lock speed","Unlock all doors on first press","Boot release behaviour","Heated washer jets / mirrors timing"]},
 {code:"IHKA",name:"Climate control",variants:"IHKA (auto) / IHKS (manual)",bus:"K-CAN",notes:"Air conditioning, heating, seat heating control.",coding:["Air recirculation memory","AC on with auto programme","Seat heating temperature levels","Auxiliary ventilation timer"]},
 {code:"KOMBI",name:"Instrument cluster",variants:"KOMBI (chrono pack adds centre gauges)",bus:"K-CAN",notes:"Speedo, rev counter, warnings, service interval (CBS).",coding:["Digital speedometer in display","Speed correction factor on/off (true speed)","Seatbelt reminder gong on/off","Fuel consumption correction factor","Language / units (miles, mpg, °C)","Service interval display options"]},
 {code:"SZL",name:"Steering column switch centre",variants:"SZL with/without cruise & MFSW",bus:"K-CAN",notes:"Indicators, wipers, cruise control, multifunction wheel, steering angle sensor.",coding:["Cruise control retrofit enable","Multifunction steering wheel enable","Rain sensor retrofit enable"]},
 {code:"MRS",name:"Airbag / restraint system",variants:"MRS5",bus:"K-CAN",notes:"Airbags, belt tensioners, occupancy sensor. Never code casually - wrong coding can disable protection.",coding:["Passenger airbag deactivation switch retrofit","Occupancy sensor options (market dependent)"]},
 {code:"PDC",name:"Park distance control",variants:"PDC rear (front on some models)",bus:"K-CAN",notes:"Parking sensors.",coding:["PDC volume / tone","PDC activation with trailer","Visual display on screen (with nav)"]},
 {code:"RAD / CCC / CIC",name:"Radio & navigation",variants:"Boost CD / Visual Boost / CCC (early) / CIC (later) / CHAMP",bus:"MOST / K-CAN",notes:"Head unit, nav, Bluetooth audio on later units.",coding:["Bluetooth audio streaming enable (CIC/CHAMP)","USB audio / iPod interface","Video in motion (where legal - check local law)","Navigation map region","DAB radio retrofit","Hifi / Harman Kardon amplifier coding"]},
 {code:"ULF / MULF / COMBOX",name:"Bluetooth & telematics",variants:"ULF2 / MULF2 / Combox",bus:"MOST",notes:"Phone prep, USB, voice control.",coding:["Voice control language","Bluetooth pairing options","USB charging / audio"]},
 {code:"AMP",name:"Amplifier",variants:"Hifi / Harman Kardon (Top Hifi)",bus:"MOST",notes:"Only with upgraded audio.",coding:["Equaliser characteristic","Speed dependent volume"]},
 {code:"CA / PGS",name:"Comfort access",variants:"PGS (passive go/start)",bus:"K-CAN",notes:"Keyless entry/start where fitted.",coding:["Comfort access handle options","Passive start options"]},
 {code:"RLS",name:"Rain / light sensor",variants:"RLS",bus:"K-CAN",notes:"Auto wipers and lights.",coding:["Sensitivity levels"]},
 {code:"FZD",name:"Roof function centre",variants:"FZD (sunroof / alarm / interior mirror)",bus:"K-CAN",notes:"Panoramic roof, alarm interior sensor, auto-dimming mirror.",coding:["Sunroof comfort closing","Alarm interior protection","Tilt sensor"]},
 {code:"DWA",name:"Alarm system",variants:"DWA",bus:"K-CAN",notes:"Factory alarm where fitted.",coding:["Acoustic arm/disarm chirp","Tilt / interior sensor on/off"]},
 {code:"EHC / VDM",name:"Suspension (rare)",variants:"Not common on R56 hatch; seen on some R60",bus:"PT-CAN",notes:"Most R56 cars have passive suspension - no module.",coding:[]},
 {code:"GWS",name:"Gear selector (auto)",variants:"GWS",bus:"PT-CAN",notes:"Automatic selector lever.",coding:["Paddle shift enable (with EGS)"]}
];

window.R56_MODELS = [
 {model:"R56 Hatch",years:"2006-2013",engines:"One 1.4/1.6 (N12/N16), Cooper 1.6 (N12/N16), Cooper S 1.6 turbo (N14/N18), JCW 1.6 turbo, One D / Cooper D 1.6 diesel (W16/N47), Cooper SD 2.0 diesel (N47)"},
 {model:"R55 Clubman",years:"2007-2014",engines:"Same engine range as R56 hatch"},
 {model:"R57 Convertible",years:"2009-2015",engines:"Cooper, Cooper S, JCW, Cooper D (N12/N16/N18/N47)"},
 {model:"R58 Coupe",years:"2011-2015",engines:"Cooper, Cooper S, JCW, Cooper SD (N16/N18/N47)"},
 {model:"R59 Roadster",years:"2012-2015",engines:"Cooper, Cooper S, JCW, Cooper SD"},
 {model:"R60 Countryman",years:"2010-2016",engines:"One, Cooper, Cooper S, JCW, One D, Cooper D, Cooper SD - ALL4 variants"},
 {model:"R61 Paceman",years:"2012-2016",engines:"Cooper, Cooper S, JCW, Cooper D, Cooper SD - ALL4 variants"}
];

// Common MINI/BMW P-code hints (generic OBD2 definitions are shown in the app;
// these are R56-specific pointers, not a substitute for proper diagnosis)
window.R56_DTC_HINTS = {
 "P0087":"Fuel rail pressure too low - on N14/N18 check high-pressure fuel pump, common failure.",
 "P0300":"Random misfire - plugs, coils, carbon build-up on intake valves (N14 especially).",
 "P0301":"Cylinder 1 misfire - swap coil/plug to confirm before buying parts.",
 "P0302":"Cylinder 2 misfire - swap coil/plug to confirm.",
 "P0303":"Cylinder 3 misfire - swap coil/plug to confirm.",
 "P0304":"Cylinder 4 misfire - swap coil/plug to confirm.",
 "P0171":"System too lean - check intake leaks, PCV, MAF/MAP, fuel pressure.",
 "P0172":"System too rich - check injectors, fuel pressure, air filter.",
 "P2187":"Lean at idle - vacuum/PCV leak is a common R56 cause.",
 "P2188":"Rich at idle - check injectors and fuel pressure.",
 "P0420":"Catalyst efficiency - check exhaust leaks and lambda sensors before condemning the cat.",
 "P0012":"Intake cam timing over-retarded - VANOS solenoid, oil condition/level, timing chain stretch.",
 "P0015":"Exhaust cam timing over-retarded - VANOS, chain stretch (N14 death rattle check).",
 "P0340":"Camshaft position sensor circuit - sensor, wiring, timing.",
 "P0365":"Camshaft position sensor B circuit.",
 "P0507":"Idle speed high - throttle body, vacuum leak, adaptations.",
 "P1125":"Throttle actuator fault - check throttle body and wiring.",
 "P115C":"Mass air flow plausibility (BMW specific) - intake leaks are common.",
 "P1497":"Unmetered air after compressor (BMW specific) - boost/intake leak.",
 "P2885":"Boost pressure control deviation (BMW specific) - diverter valve, wastegate, boost leaks.",
 "P2D52":"Super knock (BMW specific, N14) - fuel quality, carbon, plugs; do not ignore."
};

window.R56_SERVICE_FUNCTIONS = [
 {name:"Clear fault codes & MIL",tool:"This app / ELM327 (Mode 04)",safety:"Record codes first. Clearing resets readiness monitors.",executable:true},
 {name:"Read pending / permanent codes",tool:"This app / ELM327 (Modes 07 & 0A)",safety:"Read-only.",executable:true},
 {name:"Freeze frame snapshot",tool:"This app / ELM327 (Mode 02)",safety:"Read-only. Shows conditions when the fault set.",executable:true},
 {name:"Readiness monitors",tool:"This app / ELM327 (Mode 01 PID 01)",safety:"Read-only. Needed before MOT emissions readiness.",executable:true},
 {name:"Oxygen sensor & on-board monitor tests",tool:"This app / ELM327 (Modes 05 & 06)",safety:"Read-only test results from the ECU.",executable:true},
 {name:"Throttle body adaptation reset",tool:"ISTA / INPA / BMW-capable scanner",safety:"Follow the guided relearn; idle may hunt until adaptations rebuild.",executable:false},
 {name:"VANOS adaptation reset",tool:"ISTA / INPA",safety:"Only after timing/VANOS repairs. Wrong use can mask a stretched chain.",executable:false},
 {name:"Fuel adaptation / mixture reset",tool:"ISTA / INPA",safety:"After fixing air/fuel faults; expect a relearn period.",executable:false},
 {name:"Battery registration & type change",tool:"ISTA / BimmerLink / BMW-capable scanner (IBS cars)",safety:"Register same-spec battery; coding needed if capacity/type changes.",executable:false},
 {name:"Service interval (CBS) reset",tool:"Cluster buttons or ISTA",safety:"Only after the service is actually done.",executable:false},
 {name:"Steering angle sensor calibration",tool:"ISTA / BMW-capable scanner",safety:"Wheels straight, level ground; needed after alignment/SZL work.",executable:false},
 {name:"DSC / ABS bleed & sensor calibration",tool:"ISTA",safety:"Pressure bleeder and guided routine; brakes are safety-critical.",executable:false},
 {name:"Injector coding / quantity adjustment",tool:"ISTA (diesel N47 mainly)",safety:"Enter each injector's calibration code exactly.",executable:false},
 {name:"DPF regeneration (diesel)",tool:"ISTA / BMW-capable scanner",safety:"Hot exhaust, outdoors only, follow temperature and fuel conditions.",executable:false},
 {name:"Electronic parking brake service mode",tool:"Not applicable to most R56 (manual handbrake)",safety:"R56 hatch uses a cable handbrake.",executable:false},
 {name:"Key programming / CAS- EWS alignment",tool:"Specialist BMW tools only",safety:"Immobiliser security function. Not an ELM327 job.",executable:false},
 {name:"Module coding & flashing",tool:"BimmerCode (coding) / ISTA-P, WinKFP (flashing)",safety:"Back up first, charger connected, never interrupt a flash.",executable:false},
 {name:"Component activation tests (fan, fuel pump, solenoids)",tool:"ISTA / INPA",safety:"Active tests move real hardware; keep clear of belts/fans.",executable:false}
];
