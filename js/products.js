// Product data: name, part, bike, price, description, photo.
// bike: nvx155, rxz or y15.  part: engine, camshaft, transmission or electrical.
const PRODUCTS = [
  ["r1","COIL PLUG - ESR MOTOR","electrical","rxz",50,"Delivers high voltage to the spark plug to support reliable ignition and engine performance.","coil_rxz.jpg"],
  ["r2","HEAD RXZ - ESR MOTOR","engine","rxz",150,"Covers the top of the cylinder and helps maintain proper compression for efficient engine operation.","head_rxz.jpg"],
  ["r3","CRANKSHAFT RXZ - ESR MOTOR","engine","rxz",450,"Converts the piston's reciprocating motion into rotational movement to generate engine power.","crankshaft_rxz.jpg"],
  ["r4","MANGKUK CLUTCH RXZ SET PRIMARY","transmission","rxz",250,"Houses the clutch assembly and helps transfer engine power to the transmission system.","clutch_rxz.jpg"],
  ["y1","FUEL LINE HOSE DOUBLE INJECTOR Y15ZR - ESR MOTOR","fuel","y15",80,"Transfers fuel from the fuel tank to the engine's fuel delivery system.","hose_y15.jpg"],
  ["y2","SUPER HEAD ESR X-PRO FULL CNC PORTING Y15ZR","engine","y15",330,"Enhances engine performance by improving airflow and supporting efficient combustion.","head_y15.jpg"],
  ["y3","BRAKE DISC FLOATING YAMAHA ESR","brakes","y15",160,"Provides effective braking power and better control when slowing down or stopping the motorcycle.","brake_disc_y15.jpg"],
  ["y4","SEAT - ESR MOTOR","seat","y15",130,"Provides comfortable seating and proper support for riders during daily rides and long-distance journeys.","seaty15.jpg"],
  ["y5","EXHAUST BACK PRESSURE Y15ZR - ESR MOTOR","exhaust","y15",220,"Directs exhaust gases away from the engine while influencing engine performance and exhaust sound.","exhaust_y15.jpg"],
  ["n1","MONOSHOCK NVX 305MM","suspension","nvx155",500,"Sold as a set. Absorbs shocks and vibrations from uneven road surfaces to improve riding comfort and stability.","shock_nvx.jpg"],
  ["n2","FRONT BRAKE DISC FLOATING ESR MOTOR (T DRIVE) SUS JAPAN MATERIAL - NVX 260MM THICK 4MM - 2PC (LEFT AND RIGHT) 310MM","brakes","nvx155",220,"Provides reliable braking performance by creating friction with the brake pads to slow down or stop the motorcycle.","brake_disc_nvx.jpg"],
  ["n3","B65-E5411-01 YAMAHA 100% ORIGINAL NVX155 V2 CRANKCASE LEFT SIDE CVT COVER","transmission","nvx155",172,"Covers and protects the CVT belt and pulleys from water, dirt and road debris.","cvt_cover_nvx.jpg"]
].map(([id, name, part, bike, price, text, photo]) => ({ id, name, part, bike, price, text, img: "images/" + (photo || "parts-illustration.svg") }));
