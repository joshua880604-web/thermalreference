import {tpGuide,tpSources} from "./tp-guide.mjs"
import {mxGuide,mxSources} from "./mx-guide.mjs"
import {txGuide,txSources} from './tx-guide.mjs'
import {tubeGuide,tubeSources} from './tube-guide.mjs'
import {accuracyGuide,accuracySources} from './accuracy-guide.mjs'
import {noiseGuide,noiseSources} from './noise-guide.mjs'
import {responseGuide} from './response-guide.mjs'
import {responseSources} from './response-sources.mjs'
import {sheathGuide} from './sheath-guide.mjs'
import {errorGuide} from './error-guide.mjs'
import {lifeGuide} from './life-guide.mjs'
import {driftGuide} from './drift-guide.mjs'
import {sensorArticles} from './sensors.mjs'
import {processArticles} from './process-guides.mjs'
import {heaterArticles} from './heater-guides.mjs'
import {thermistorArticles} from './thermistor-guides.mjs'
import {rtdGuides} from './rtd-guides.mjs'
import {controlGuides} from './control-guides.mjs'
import {thermocoupleGuides} from './thermocouple-guides.mjs'
import {selectionGuides} from './selection-guides.mjs'
import {heaterSelection} from './heater-selection.mjs'
import {applications} from './application-guides.mjs'
import {elementGuides} from './element-guides.mjs'
import {furnaceGuides} from './furnace-guides.mjs'
import {industrialGuides} from './industrial-guides.mjs'
export const sources={
 ...tpSources,
 ...mxSources,
 ...txSources,
 ...tubeSources,
 ...accuracySources,
 ...noiseSources,
 ...responseSources,
 IM23:['A. Ibrahim & S. MacIntyre · 2023','Failure analysis of Incoloy 800 water immersion heating element · Figs. 2, 8, 11, 20–21 and Tables 2–5 · CC BY 4.0','https://doi.org/10.1007/s44173-023-00014-6'],
 SONG18:['Song et al. · Engineering Failure Analysis, 2018','Failure analysis of electric-heater tube for heat-storage tank · abstract and visual examination','https://doi.org/10.1016/j.engfailanal.2018.02.002'],
 GSB:['L. Green, M. Shuttlesworth & E. C. Buc','Loss Investigations Involving Heating Element Failures · laboratory examination, Table 2 and Fig. 6','https://goodsonengineering.com/wp-content/uploads/2017/10/ISFI-Abstract_Heating-Element-Failures.pdf'],
 DEP12:['M. A. P. Castanho & C. R. Baldo · IMEKO 2012','A Study of Inhomogeneities of Thermocouples and Its Contribution to the Calibration Uncertainty Calculus · Fig. 11, Table 2','https://www.imeko.org/publications/wc-2012/IMEKO-WC-2012-TC12-O3.pdf'],
 DUCT69:['National Bureau of Standards · 1969','Radiation Errors in Air Ducts Under Nonisothermal Conditions Using Thermocouples, Thermistors, and a Resistance Thermometer · BSS 26, sections 5–7','https://www.govinfo.gov/content/pkg/GOVPUB-C13-28e1aeb4cc1e2407c74d276045e4d875/pdf/GOVPUB-C13-28e1aeb4cc1e2407c74d276045e4d875.pdf'],
 GUIDE23:['BIPM · CCT 2023','Guide to Secondary Thermometry · Thermocouple Thermometry, Part 2: Calibration','https://www.bipm.org/documents/20126/41773843/Thermocouple_Thermometry_Part2.pdf/42e4ec36-5602-e696-31df-d1cb10ebf7cc?download=true&t=1700234278871&version=1.1'],
 NHL:['Nippon Heater · 日本ヒーター株式会社','ヒーターの寿命と効率 · Sections 1–2, heater life and watt density','https://www.nippon-heater.co.jp/wp-content/themes/JapaneseHeater/designmaterials/pdf/heater_life_expectation.pdf'],
 NHA:['Nippon Heater · 日本ヒーター株式会社','ヒーターの表面温度とワット密度の関係 · Experimental conditions and captions 1–12','https://www.nippon-heater.co.jp/designmaterials/surfacecolor'],
 COR17:['S. Qu et al. · 2017','Study on Corrosion of Water Heater Heat Tube under Loading State · pp. 99–100, Figs. 1–2 · DOI 10.12677/japc.2017.62012','https://pdf.hanspub.org/japc20170200000_86255009.pdf'],
 BAT84:['G. H. Stickford Jr. & O. D. Johnson · 1984','The Effect of Hard-Water Scale Buildup on Water Heater Life-Cycle Efficiency · Water heater selection and conclusion 4','https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/1984/SS84_Panel5_Paper_18.pdf'],
 HE86:['和再宁 · 1986','电热管寿命的快速测试方法 · pp. 35–36, Fig. 3 · DOI 10.19784/j.cnki.issn1672-0172.1986.04.022','https://doi.org/10.19784/j.cnki.issn1672-0172.1986.04.022'],
 NB19:['NB/T 10291–2019','加热空气用日用管状电热元件等效加速寿命试验方法 · §§ 1, 3, 4','https://hbba.sacinfo.org.cn/portal/download/e5a69c61ed3ad94f177a7c5371e5cc2b5110bb79c2ac171cfacfc80accb94efa'],
 SC15:['M. Scervini · IMEKO 2015','Drift of nickel based MIMS thermocouples at temperatures above 1000°C · §§3.1–3.4, Figs. 7–9','https://www.imeko.org/publications/wc-2015/IMEKO-WC-2015-TC12-260.pdf'],
 TK22:['D. J. L. Tucker et al. · 2022','Thermoelectric stability of dual-wall and conventional type K and N thermocouples · Table 3 · DOI 10.1088/1361-6501/ac57ee','https://eprintspublications.npl.co.uk/9565/1/eid9565.pdf'],
 F1:['Tempco','Silicone rubber heater catalog · Construction and wattage recommendations','https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf'],
 F2:['Tempco','Customer mounting procedure for silicone rubber heaters with PSA','https://www.tempco.com/Tempco/Resources/User-Manuals/SIliRubber_PSA_SHS.pdf'],
 KAP:['Tempco','Kapton heaters · Etched foil construction','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Flexible-Heaters/Kapton-Heaters.htm'],
 SPH:['Tempco','Screw plug immersion heaters · Plug and element materials','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Process-Heaters/Screw-Plug-Immersion-Heaters.htm'],
 HEL:['Wolfram MathWorld','Helix · Circular helix parameters and arc length','https://mathworld.wolfram.com/Helix.html'],
 MITC:['MIT','Thermodynamics and Propulsion · §16.5.1 Cylindrical shell','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node119.html'],
 COIL:['Tempco','Mightyband coil heaters · Construction and applications','https://www.tempco.com/Mightyband-Coil-Heaters.htm'],
 SKP:['Skutt','Kiln parts finder · Voltage, phase, brick and family','https://skutt.com/ceramic-kilns/parts-finder/'],
 SKB:['Skutt','Computer balanced elements and zone control','https://skutt.com/ceramic-kilns/features-benefits/balanced-elements/'],
 SCC:['Skutt','Current sensing and diagnostic readings','https://skutt.com/ceramic-kilns/features-benefits/current-sensing/'],
 K17:['Kanthal','Super 1700 · Molybdenum disilicide element data','https://www.kanthal.com/en/products/datasheets/material-datasheets/ceramic-elements/molybdenum-disilicide/kanthal-super-1700/'],
 KSD:['Kanthal','Globar SD · Silicon carbide element grades and applications','https://www.kanthal.com/en/products/furnace-products/electric-heating-elements/silicon-carbide-heating-elements/element-grades/globar-sd/'],
 CRE:['Ceramicx','Comparison of aged infrared reflector efficiency · Heat flux mapping','https://www.ceramicx.com/why-infrared/testing---white-papers/comparison-of-aged-infrared-reflector-efficiency'],
 CPR:['Ceramicx','Evaluating thermoplastic prepreg infrared heating elements · PEEK trials','https://www.ceramicx.com/why-infrared/testing---white-papers/evaluating-thermoplastic-prepreg-infrared-heating-elements'],
 TCIN:['Tempco','Circulation heater installation recommendations · Flow and limits','https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/CircHtrInstall.pdf'],
 TCSE:['Tempco','Selecting the proper circulation heater · Watt density and deposits','https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/CircHtrSlctnGuide.pdf'],
 TCH:['Tempco','Circulation heaters · Vessel and immersion element options','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Process-Heaters/Circulation-Heaters.htm'],
 PSZ:['Process Technology','TYTAN water heater sizing · Flow and temperature rise','https://www.processtechnology.com/wp-content/uploads/2024/05/tytansizing.pdf'],
 FTE:['Ceramicx','FTE · Full Trough Element, 26W30 technical sheet','https://www.ceramicx.com/download/18.3ba5bcad19ed4683e731b89/1784718340829/data_sheet_fte_26w30.pdf'],
 FQE:['Ceramicx','FQE · Full Quartz Element, 26W30 technical sheet','https://www.ceramicx.com/download/18.3ba5bcad19ed4683e731b93/1784724813815/data_sheet_fqe_26w30.pdf'],
 CXF:['Ceramicx','Full Trough Element · Embedded alloy and body construction','https://www.ceramicx.com/infrared-products/infrared-element/ceramic-element/ceramic-trough-element/full-trough-element-fte'],
 CFH:['Tempco','Ceramic fiber heaters · Insulation and construction options','https://www.tempco.com/Ceramic-Fiber-Heaters.htm'],
 QTE:['Tempco','Quartz tubular elements · Fused quartz and resistance coil','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Infrared-Heaters/Quartz-Tubular-Elements.htm'],
 QSL:['Tempco','Sealed IR quartz lamps · Filament and reflector options','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Infrared-Heaters/Sealed-IR-Quartz-Lamps.htm'],
 JCO:['JULABO','CORIO C · Bath dimensions, temperature stability and cooling','https://www.julabo.com/en/products/heating-circulators/heating-immersion-circulators/corio-c'],
 JCD:['JULABO','CORIO CD · Optional pump set and external applications','https://www.julabo.com/en/products/heating-circulators/heating-immersion-circulators/corio-cd'],
 BTI:['BriskHeat','TTI immersion heaters · Online specifications and setpoint range','https://www.briskheat.com/products/tote-tank-ibc-immersion-heaters-tti'],
 BIM:['BriskHeat','IBC Tote Tank and 55-Gallon Drum Immersion Heater · Instruction manual','https://www.briskheat.com/cdn/shop/files/IBC_Tote_Tank_and_Drum_Immersion_Heater-061226.pdf?v=17877448019834140986'],
 BIC:['BriskHeat','Tote Tank/IBC Immersion Heaters · Catalog sheet and connection dimensions','https://www.briskheat.com/cdn/shop/files/TTI_Tote_Tank-IBC_Immersion_Heaters-Catalog.pdf?v=967789517977422650'],
 BWR:['BriskHeat','Wrap-around IBC tote tank heaters · Heating zones and temperature controls','https://www.briskheat.com/products/wrap-around-ibc-tote-tank-heaters-tote'],
 LD:['Tempco','Low-density cartridge heaters · Ceramic insulation and end disc','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Cartridge-Heaters/Low-Density-Cartridge-Heaters.htm'],
 HD:['Tempco','Hi-density cartridge heaters · Coil position and swaged MgO insulation','https://www.tempco.com/Hi-Density-Cartridge-Heaters.htm'],
 MNC:['Tempco','Hi-density miniature cartridge heaters · Dimensional specifications and Type M3 ratings','https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityMiniatureCartridgeCatalogPages.pdf'],
 TFP:['Chemours','Teflon™ fluoropolymer resins · PTFE, PFA and FEP','https://www.teflon.com/en/products/resins'],
 TMT:['Tempco','TMT01 · PTFE single-element coil heater, application temperatures','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Tank-Heaters/-Fluoropolymer-PTFE-Single-Element-Coil-Heater-TMT01.htm'],
 QU:['Tempco','KMH · Quartz tube heaters and guard options','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Tank-Heaters/-Quartz-Single-and-Triple-Tube-Style-Heaters.htm'],
 DIB:['Tempco','Blanket drum heaters · Heated area and control ranges','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Drum-Heaters/Blanket-Drum-Heaters.htm'],
 DBN:['Tempco','Silicone rubber drum and pail heaters · Applications','https://www.tempco.com/Silicone-Rubber-Drum-and-Pail-Heaters.htm'],
 DIS:['Tempco','Drum immersion heaters · Metal drums, bung opening and heated riser','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Drum-Heaters/Drum-Immersion-Heaters.htm'],
 NGL:['NIST','Guide to the SI · Appendix B.8, US liquid gallons to liters','https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8'],
 IC:['Tempco','Immersion Cartridge Heaters · Fittings, sheath and termination temperature ratings','https://www.tempco.com/Immersion-Cartridge-Heaters.htm'],
 SK:['Skutt','KilnMaster · ConeFire and Ramp/Hold controls','https://skutt.com/ceramic-kilns/features-benefits/the-controller/'],
 SKM:['Skutt','KilnMaster operating manuals by manufacturing date','https://skutt.com/skutt-resources/manuals/kilnmaster-manuals/'],
 REG:['Regloplas','Temperature control units · Circuit design, fluid and process temperature FAQ','https://www.regloplas.com/en/services/know-how/faq'],
 CONAIR:['Conair','Thermolator · Water temperature control units and cooling options','https://www.conairgroup.com/product-category/temperature-control-units/'],
 OMEC:['OMRON','E5EC and E5EC-B · Inputs, indication accuracy and control outputs','https://www.ia.omron.com/products/family/3102/specification.html'],
 DBAND:['Tempco','Duraband · Built-in thermocouples, couplings and probe clearances','https://www.tempco.com/Duraband-Heaters.htm'],
 DINS:['Tempco','Installation recommendations for Duraband band heaters','https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsInstall.pdf'],
 C321:['Carbolite','3216P1 and 3216P5 · Paired ramp and dwell segments','https://www.carbolite.com/products/control-options/3216-programmable-controllers/'],
 C350:['Carbolite','3508P1 · Ramp, step and dwell segments','https://www.carbolite.com/products/control-options/3508-programmable-controllers/'],
 TR10:['WIKA', 'TR10-B · TE 60.02, elements, measuring inserts and response times in water', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6002_en_co.pdf'],
 XTR:['Texas Instruments', 'XTR105 · 4–20 mA current transmitter with RTD excitation and linearization', 'https://www.ti.com/lit/ds/symlink/xtr105.pdf'],
 TW30:['WIKA', 'TW30 · TW 95.30, thermowell for lap flanges and shank options', 'https://www.wika.com/media/Data-sheets/Temperature/Thermowells/ds_tw9530_en_co.pdf'],
 SS304:['Alleima', '3R12 · 304/304L tube and pipe, corrosion resistance', 'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-3r12/'],
 SS316:['Alleima', '3R60 · 316/316L tube and pipe, composition and corrosion resistance', 'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-3r60/'],
 CBL:['Thermometrics', 'Cable probe temperature sensor · Assembly and mounting', 'https://amphenol-sensors.com/en/thermometrics/assemblies/2964-cable-probe-temperature-sensor'],
 TDK:['TDK Electronics', 'NTC thermistors · General technical information, sections 3.2.2 and 3.2.6', 'https://www.tdk-electronics.tdk.com/download/531116/19643b7ea798d7c4670141a88cd993f9/pdf-generaltechnicalinformation.pdf'],
 CLP:['Thermometrics', 'JS8741 · Pipe clip construction and R25 variants', 'https://amphenol-sensors.com/en/thermometrics/assemblies/3359-js8741-pipe-clip'],
 GC:['Thermometrics', 'GC11, GC14 and GC16 · Glass-encapsulated NTC chips', 'https://amphenol-sensors.com/en/thermometrics/ntc-thermistors/glass/3311-gc-series'],
 C100:['Thermometrics', 'Epoxy Type C100 · Thermal and electrical properties', 'https://amphenol-sensors.com/en/thermometrics/ntc-thermistors/epoxy/3329-c100'],
 PIPE:['Thermometrics', 'JS9218 · Oil-to-oil and on-pipe response times', 'https://amphenol-sensors.com/en/thermometrics/assemblies/js9218-pipe-clip-surface-temperature-sensor'],
 SMD:['Thermometrics', 'SMD series · Chip sizes and construction', 'https://amphenol-sensors.com/en/thermometrics/ntc-thermistors/smd/951-smd'],
 MNT:['Murata', 'Key points for NTC thermistor mounting positions', 'https://www.murata.com/en-us/products/thermistor/ntc/overview/basic/mounting-position'],
 KIC:['KiCad', 'Device symbol library · Thermistor_NTC and Thermistor_PTC variants', 'https://kicad.github.io/symbols/Device.html'],
 A1:['Kanthal','Kanthal® A-1 · FeCrAl wire, electrical and thermal properties','https://www.kanthal.com/en/products/datasheets/material-datasheets/wire/resistance-heating-wire-and-resistance-wire/kanthal-a-1/'],
 N80:['Kanthal','Nikrothal® 80 · NiCr wire, resistivity and temperature factors','https://www.kanthal.com/en/products/datasheets/material-datasheets/wire/resistance-heating-wire-and-resistance-wire/nikrothal-80/'],
 N60:['Kanthal','Nikrothal® 60 · Resistance wire, physical properties','https://www.kanthal.com/en/products/datasheets/material-datasheets/wire/resistance-heating-wire-and-resistance-wire/nikrothal-60/'],
 CAR:['Tempco','Cartridge heaters · Construction types and applications','https://www.tempco.com/Cartridge-Heaters.htm'],
 FIN:['Tempco','Finned tubular heaters · Spiral fins and materials','https://www.tempco.com/Products/Electric-Heaters-and-Elements/Tubular-Heaters/Finned-Tubular-Heaters.htm'],
 FW:['Tempco','THF finned tubular heaters · Air heating calculations and limits','https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/FinnedTubularWattDnsty.pdf'],
 LOCK:['OSHA','29 CFR 1910.333 · Deenergization, lockout and verification','https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333'],
 NTM:['Murata', 'NTC thermistors · R–T characteristics, B constant and dissipation', 'https://www.murata.com/en-us/products/thermistor/ntc/overview/basic/characteristic'],
 PT:['Murata', 'PTC thermistors · Resistance–temperature characteristics', 'https://www.murata.com/en-us/products/thermistor/ptc/overview/basic/resistance-temperature'],
 NTC:['Vishay', 'NTCLE100E3 · 10 kΩ variant, B25/85 and intermediate resistance table', 'https://www.vishay.com/docs/29049/ntcle100.pdf'],
 TT:['Texas Instruments', 'SBAA338A · Monitoring NTC Thermistor Circuit With Single-Ended ADC', 'https://www.ti.com/lit/an/sbaa338a/sbaa338a.pdf'],
 ADT:['Adafruit', 'Using a Thermistor · 10 kΩ and B = 3950 K example', 'https://learn.adafruit.com/thermistor/using-a-thermistor'],
 W1:['Tempco', 'Standard Thermowells for Industrial Applications · Velocity ratings and dimensional tables, pp. 14-76 onward', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/ThermowellCatalogPages.pdf'],
 W5:['ASME', 'PTC 19.3 TW – 2016 (R2025) · Thermowells, public scope description', 'https://www.asme.org/codes-standards/find-codes-standards/thermowells'],
 omron:['OMRON', 'Temperature Controllers · Principles and control actions', 'https://www.ia.omron.com/support/guide/53/introduction.html'],
 omtech:['OMRON', 'Temperature Controllers · Control terminology, time proportioning and autotuning', 'https://www.ia.omron.com/support/guide/53/explanation_of_terms.html'],
 ommore:['OMRON', 'Temperature Controllers · Troubleshooting overshoot and input errors', 'https://www.ia.omron.com/support/guide/53/further_information.html'],
 RC:['TC Ltd','RTD colour codes and 2, 3 and 4 wire connections','https://www.tc.co.uk/rtd-pt100-information/rtd-colour-codes.html'],
 RTA:['TC Ltd','IEC 60751 Pt100 resistance vs temperature table','https://www.tc.co.uk/rtd-pt100-information/rtd-pt100-output-table.html'],
 STD:['TC Ltd','Standard thermocouple connectors · Round pins and conductor sizes','https://www.tc.co.uk/thermocouple_connectors/standard_connectors.html'],
 MINI:['TC Ltd','Miniature thermocouple connectors · Flat pins and conductor sizes','https://www.tc.co.uk/thermocouple_connectors/miniature_connectors.html'],
 NC:['NIST','Thermocouples Calibrations Services · Methods and uncertainties','https://www.nist.gov/pml/sensor-science/temperature-humidity/thermocouples-calibrations-services'],
 UN:['NIST','C. W. Meyer and K. M. Garrity · Updated Uncertainty Budgets for NIST Thermocouple Calibrations','https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=911861'],
 EU:['EURAMET','Calibration Guide No. 11, version 2.0 · Temperature indicators and simulators, §§3 and 6','https://www.euramet.org/Media/docs/Publications/calguides/EURAMET_cg-11__v_2.0_Temperature_Indicators.pdf'],
 RT:['Texas Instruments','Joseph Wu · A Basic Guide to RTD Measurements, §§1.1–1.5','https://www.ti.com/lit/pdf/sbaa275'],
 CC:['OMEGA','ANSI and IEC Color Codes for Thermocouples, Wire and Connectors, p. H-1','https://assets.omega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/tc_colorcodes.pdf'],
 DIAG:['TC Ltd','Troubleshooting Thermocouples and RTDs · Polarity, cable checks and fault symptoms','https://www.tc.co.uk/thermocouple-and-rtd-guide/troubleshooting-thermocouples-rtds.html'],
 CR:['Chromalox','Technical Overview · Electrical Fundamentals and Ohm’s Law, p. I-36','https://content.chromalox.com/-/media/chromalox/documents/design-guides/chromalox20technical20overview.ashx'],
 N:['NIST','SRD 60 · ITS-90 thermocouple tables and coefficients','https://its90.nist.gov/ThermoDownloads'],
 M:['NIST','Monograph 175 · Tables 1.1.1 and 3.3.1 through 9.3.1','https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf'],
 TI:['Texas Instruments','Joseph Wu · A Basic Guide to Thermocouple Measurements, §1.1–1.3','https://www.ti.com/lit/an/sbaa274a/sbaa274a.pdf'],
 IEC:['IEC','60584-1:2013 · EMF specifications and tolerances','https://webstore.iec.ch/en/publication/2521'],
 IEC3:['IEC','60584-3:2021 · Extension and compensating cables','https://webstore.iec.ch/en/publication/63754'],
 TESTO:['Testo','0602 2693 · Type K immersion and penetration probe, technical data','https://www.testo.com/en-US/products/probes/probes-air-temperature-measurement/super-quick-waterproof-immersion-penetration-probe-t-c-typ/p/0602-2693'],
 WIRE:['Tempco','Thermocouple and Extension Wire · pp. 14-102–106, 14-108, 14-110–111','https://www.tempco.com/wp-content/uploads/2025/12/TCWire_ExtWireCatalogPages.pdf'],
 PL:['Tempco','Screw Plug Immersion Heaters · Construction and selection checklist','https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'],
 FL:['Tempco','Selecting the Proper Flanged Heater · Mounting and watt density','https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/Selecting-The-Proper-Flanged-Heater.pdf'],
 OT:['Chromalox','Over-the-Side Immersion Heaters · Overview','https://content.chromalox.com/-/media/chromalox/documents/design-guides/dg-immersion-heaters-over-the-side.ashx'],
 LV:['Chromalox','PD407-18 · Industrial Screw Plug Immersion Heaters, installation and operation','https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/im/im-pd407.ashx'],
 MET:['Tempco','Hi-Density Metric Cartridge Heaters · Dimensional specifications','https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeMetricCatalogPages.pdf'],
 FIT:['Tempco','Metric Hi-Density · Determining fit and recommended watt density, pp. 2-29–30','https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeMetricLifeExpctncy.pdf'],
 CA:['Tempco','Hi-Density Cartridge Heaters · Installation considerations, p. 2-7','https://www.tempco.com/wp-content/uploads/Resources/02-Cartridge-Resources/HiDensityCartridgeInstall.pdf'],
 H:['Tempco','Tubular Heater Introduction · Construction & design guidelines','https://www.tempco.com/wp-content/uploads/Resources/10-Tubular-Resources/TubularHeaterCatalogPages.pdf'],
 E:['Tempco','Electrical Information · Watt density calculations','https://www.tempco.com/wp-content/uploads/Resources/16-Engineering-Data/ElectricalInfo.pdf'],
 S:['Tempco','Sheath Material Selection Guide · Process variables','https://www.tempco.com/wp-content/uploads/Resources/16-Engineering-Data/RecommendedSheathMaterials.pdf'],
 Q:['Tempco','Heat Requirement Calculations · Start-up and operating heat','https://www.tempco.com/wp-content/uploads/Resources/16-Engineering-Data/HeatRequirementCalcs.pdf']
}
// Each entry has equivalent English and Chinese text. # marks section headings, = marks equations.
export const articles=[
{
 slug:'type-k-j-t-thermocouples',img:0,subject:0,kind:0,refs:['M','TI','CC'],tool:'reference-tables',tags:'type k vs type j thermocouple types T type k type j type t comparison temperature range 分度号 K型和J型 区别 量程 选型',
 alt:['Three miniature thermocouple plugs','三种微型热电偶插头'],
 title:['Type K vs. Type J vs. Type T thermocouples','K 型、J 型和 T 型热电偶怎么选？'],
 intro:['A Type K probe produces 4.096 mV at 100 °C with a 0 °C reference. Type J produces 5.269 mV and Type T produces 4.279 mV under the same conditions. Before replacing a probe, match its letter to the controller setting and the extension wire.','测量端为 100 °C、参考端为 0 °C 时，K 型输出 4.096 mV，J 型为 5.269 mV，T 型为 4.279 mV。更换探头前，先确认探头分度号、控制器设置和延长线型号相互匹配。'],
 body:[`# selection|Which type fits the application?
Start with the temperatures the sensor will actually encounter, including start-up and cleaning. The intervals below mark where NIST publishes a voltage relationship. The sheath, seals and cable can narrow a finished probe’s working range. [1][2]
|Type|Positive / negative leg|Reference interval
|K|Nickel-chromium / nickel-aluminum|−270 to 1,372 °C
|J|Iron / copper-nickel|−210 to 1,200 °C
|T|Copper / copper-nickel|−270 to 400 °C
For a 500 °C fixture, remove T from this list. Check the atmosphere before choosing between K and J. The iron leg of J is susceptible to oxidation. At −40 °C, all three have defined reference values. For an existing Type T logger, start with a rated T assembly. [1][3]
For a subzero example see the {type-t-thermocouple|Type T wire and voltage guide}. Compare {type-e-thermocouple|Type E sensitivity} and {type-n-thermocouple|Type N compatibility} when reviewing other base-metal options.
# signal|Compare K, J and T in millivolts
@ compare|Ideal output at 100 °C with a 0 °C reference. The bars start at zero and share a millivolt scale. [1]
|Tip °C|K (mV)|J (mV)|T (mV)
|−40|−1.527|−1.961|−1.475
|0|0.000|0.000|0.000
|100|4.096|5.269|4.279
|200|8.138|10.779|9.288
|500|20.644|27.393|—
Values use the ITS-90 functions with a 0 °C reference. A dash is outside the curve. For warm terminals, calculate the {how-to-test-a-thermocouple|raw voltage between the leads} before comparing it to a meter. [1][2]
# mismatch|What happens if a K probe feeds a J input?
With a 0 °C reference, a K probe at 100 °C sends about 4.096 mV. A J input interprets that signal as 78.3 °C. Reversing the mismatch, a J probe on a K input reads about 128.5 °C. These are calculated examples. At 0 °C both inputs see zero, so a single check there would miss either error. [1]
# k-vs-t|Type K vs. Type T for a refrigerated chamber
At −40 °C with a 0 °C reference, K and T differ by just 0.052 mV. A matching readout at one temperature is a poor way to identify a probe. Trace the wire designation first. For a chamber that also performs hot cycles, check the highest exposure during cleaning or defrost, the moisture seal and the full probe’s rated range. [1][3]
# faq|Common questions
? Does the larger J voltage mean better accuracy?
Signal size alone cannot establish accuracy. Compare tolerance, drift, reference compensation and electronics at the operating point. [2]
? Can I reuse a Type J extension cable for K?
Use a cable specified for the new thermocouple type. Check the {thermocouple-wire-color-code|wire color system} and connector markings together. [3]
? Is the Type K upper limit always 1,372 °C?
That is the end of the reference curve. Check the {type-k-thermocouple|rated range of the complete probe} before specifying it. [1]`,
`# selection|怎样按工况选型？
先列出探头实际经历的温度，包括启动与清洗。下表给出 NIST 分度函数覆盖的区间。护套、密封和电缆都可能限制成品探头的工作温度。[1][2]
|分度号|正极 / 负极|参考函数温区
|K|镍铬 / 镍铝|−270 至 1,372 °C
|J|铁 / 铜镍|−210 至 1,200 °C
|T|铜 / 铜镍|−270 至 400 °C
对于 500 °C 的夹具，可以先排除 T 型。K 与 J 之间还需核对使用气氛，J 型铁正极易氧化。在 −40 °C 时，三种分度号均有参考值。已有 T 型记录仪时，可先考察符合工况的 T 型探头。[1][3]
零下读数可参考{type-t-thermocouple|T 型导线与电压指南}。其他廉金属热电偶可比较{type-e-thermocouple|E 型灵敏度}和{type-n-thermocouple|N 型兼容性}。
# signal|三种热电偶的毫伏值相差多少？
@ compare|测量端为 100 °C、参考端为 0 °C 时的理想输出。横条从零开始，采用同一毫伏刻度。[1]
|测量端 °C|K (mV)|J (mV)|T (mV)
|−40|−1.527|−1.961|−1.475
|0|0.000|0.000|0.000
|100|4.096|5.269|4.279
|200|8.138|10.779|9.288
|500|20.644|27.393|—
表中数值按 ITS-90 参考函数计算，参考端为 0 °C，横线表示超出范围。若端子温度高于零度，应先算出{how-to-test-a-thermocouple|两根引线间的原始电压}，再与毫伏表读数比较。[1][2]
# mismatch|K 型探头误接到 J 型输入，会显示多少度？
参考端为 0 °C 时，100 °C 的 K 型探头输出约 4.096 mV，J 型输入会将它换算成 78.3 °C。反过来，J 型探头接到 K 型输入则约为 128.5 °C。这是按曲线计算的示例。测量端为 0 °C 时，两种输入均收到零电压，单查这一点就可能漏掉错误。[1]
# k-vs-t|冷藏室用 K 型还是 T 型？
参考端为 0 °C、测量端为 −40 °C 时，K 型与 T 型仅相差 0.052 mV。在一个温度点读数接近，难以据此确定分度号。先追查导线标记。如果还存在高温循环，应核对清洗、除霜时的最高温度、防潮密封和整支探头的额定范围。[1][3]
# faq|常见问题
? J 型电压较大就更准确吗？
单凭电压大小无法判断精度。应在使用温度下比较允差、漂移、参考端补偿和仪表误差。[2]
? J 型延长线能直接给 K 型用吗？
应选用与新探头分度号匹配的导线，并同时核对{thermocouple-wire-color-code|导线色标体系}与插头标记。[3]
? K 型上限都是 1,372 °C 吗？
这是参考曲线的终点。选型前还要看{type-k-thermocouple|整支探头的额定温度范围}。[1]`]
},
{
 slug:'tubular-heater-watt-density',img:1,subject:1,kind:1,refs:['H','E'],tool:'calculators#watt-density',tags:'watt density heater design surface area power W/cm2 W/in2 diameter 热负荷 表面功率密度 瓦密度 发热管',
 title:['How to calculate tubular heater watt density','加热管表面功率密度怎么算？'],
 intro:['Divide element power by the outside area of the heated sheath. For a round, uniformly heated tube, a 1,000 W element with a 10 mm diameter and 500 mm of active length averages 6.37 W/cm².','将功率除以实际发热部分的护套外表面积。以均匀发热的圆管为例，功率 1,000 W、外径 10 mm、有效发热长度 500 mm 时，平均表面功率密度为 6.37 W/cm²。'],
 body:[`# Measure the active surface
Use the outside diameter D and the heated length L along the tube centerline. For a {tubular-heater|U-shaped element}, include the active portion of both legs and the bend. Exclude the unheated terminal sections shown on the manufacturer’s drawing. [1]
= q = 100 P / (π D L)
Here P is in watts, D and L are in millimeters and q is in W/cm². The factor 100 converts square millimeters to square centimeters. With both dimensions in inches, use P / (π D L) directly for W/in². [2]
# How much can a length error change the answer?
Assume a 600 mm sheath with 50 mm unheated at each end. At 1,000 W and 10 mm diameter the difference is large enough to change a proposal.
|Length used|Area|Watt density
|500 mm active|157.08 cm²|6.37 W/cm²
|600 mm overall|188.50 cm²|5.31 W/cm²
Using the overall length understates the average by about 16.7%. For a bank of elements, pair total power with total heated area, or use the power and area of one element together.
# Interpreting the result
The calculation gives a surface average. For a target load, you can also {low-watt-density-heating-element|calculate the required area}. A deposit can trap heat locally, and a drop in airflow can raise sheath temperature at the same power. Ask the supplier for the allowable loading for the medium, flow and sheath alloy before specifying a heater. [1] Compare the {tubular-heater-watt-density-vs-service-life#air|sheath temperatures measured at 8.0 and 8.5 W/cm² in still air}.`,
`# 测量有效表面积
D 取护套外径，L 取沿管子中心线量得的发热长度。{tubular-heater|U 形管}要计入两条直段和弯曲部分中实际发热的部分，并按厂家图纸扣除两端不发热的冷段。[1]
= q = 100 P / (π D L)
P 的单位为 W，D 和 L 的单位为 mm，计算得到的 q 单位为 W/cm²。系数 100 用于换算平方毫米与平方厘米。若两个尺寸均用英寸，直接用 P / (π D L) 即得 W/in²。[2]
# 长度取错会有多大影响？
假设护套总长 600 mm，两端各有 50 mm 冷段。取功率 1,000 W、外径 10 mm，可以得到两组明显不同的结果。
|所用长度|面积|表面功率密度
|发热长度 500 mm|157.08 cm²|6.37 W/cm²
|护套总长 600 mm|188.50 cm²|5.31 W/cm²
使用总长会把结果低估约 16.7%。多支管并用时，整组功率要对应整组发热面积，单支功率则要对应单支面积。
# 如何解释结果
公式给出表面平均值。若已知目标面负荷，也可{low-watt-density-heating-element|反算发热面积}。结垢会阻碍局部散热，风量下降也会使相同功率下的护套温度升高。选型前应向供应商确认对应介质、流量和护套合金的允许负荷。[1]可对照{tubular-heater-watt-density-vs-service-life#air|静止空气中 8.0 和 8.5 W/cm² 两个测点的管表实测温度}。`]
},
{
 slug:'thermocouple-junction-types',img:2,subject:0,kind:0,refs:['TI'],tool:'reference-tables',tags:'junctions probe installation response time isolation noise grounded or ungrounded thermocouple exposed insulated ground loop 接地 绝缘 露端 地环路',
 alt:['Three sheathed industrial temperature probes','三支带金属护套的工业测温探头'],
 title:['Grounded or ungrounded thermocouple? How to choose','接地式和绝缘式热电偶怎么选？'],
 intro:['Choose a grounded junction for fast response when the instrument can accept a sensor connected to the sheath. Choose an ungrounded junction when a conductive path through the sheath could disturb the reading. Both designs can use the same Type K alloys.','仪表允许传感器与护套导通、又需要快速响应时，可选接地式。若护套形成的导电路径可能干扰读数，优先考虑绝缘式。同一对 K 型合金可做成这两种结构。'],
 body:[`# construction|Where does the junction touch the sheath?
The thermocouple letter identifies the alloy pair. The junction style tells you whether the weld between the two wires touches the protective tube. With the same sheath diameter, moving the weld away from the metal tip adds a thermal barrier. [1]
@ tips|Three tip constructions. The dot marks the measuring junction. The gap in the middle probe represents electrical insulation. [1]
|Tip|Electrical contact|Trade-off
|Grounded|Weld bonded to sheath|Short thermal path, possible ground loop
|Ungrounded|Weld insulated from sheath|Less electrical coupling, usually more lag
|Exposed|Bare weld touches the medium|Low thermal mass, little protection
# loop|When can a ground loop affect the reading?
Imagine a steel platen bonded to the machine frame. A grounded probe connects its measuring circuit to the platen. If the input also provides a path to earth, a potential difference between those points can drive current through the loop. A floating or isolated input can behave differently. Check the input's common-mode range and its channel-to-channel isolation. [1]
@ loop|Possible loop with a grounded tip and an earth-referenced input. An insulated tip breaks the connection at the sheath. [1]
An ungrounded tip does not give the instrument a certified isolation rating. Leave protective earth intact. For spikes during motor starts, see {thermocouple-noise#diagnosis|how to trace a jumping temperature reading}. When several probes share a non-isolated module, check the manual for allowable sensor connections before specifying the tips.
# response|Compare response times on the same basis
Suppose a test bath steps from 20 to 80 °C. A t63 measurement stops at 57.8 °C, while t90 stops at 74 °C. The same probe will give two different times. Compare the same percentage, sheath diameter, medium, flow and insertion depth. A water-bath result cannot predict a still-air response. Compare the {thermocouple-response-time#measured|measured response times for seven sheath diameters}.
# faq|Common questions
? Does a thermocouple need to be grounded?
No. The Seebeck voltage comes from the temperature distribution along two conductors. The instrument may require a bias path for a floating input. Follow its wiring diagram. [1]
? Which tip should I use in a moving air stream?
An exposed weld is a candidate in clean, nonconductive air if it can withstand the flow. In an abrasive or corrosive stream, choose a protected construction compatible with the medium. [1] If the duct walls run hotter than the air, compare {thermocouple-measurement-errors#radiation|readings with and without a radiation shield}.
? Why would both probes show the same offset?
A shared reference sensor or input setting can affect both probes. Check the {cold-junction-compensation|cold junction correction} before attributing a common offset to the tip style.`,
`# construction|测量端与护套在哪里接触？
热电偶分度号决定合金组合，测量端结构决定两根偶丝的焊点是否接触保护管。护套外径相同时，焊点与金属端部之间多一层绝缘材料，传热路径也会改变。[1]
@ tips|三种探头结构。圆点代表测量端，中间探头的焊点与护套之间填有绝缘材料。[1]
|结构|电气接触|主要取舍
|接地式|焊点与护套相连|传热路径短，可能形成地环路
|绝缘式|焊点与护套绝缘|减少电气耦合，通常响应较慢
|露端式|裸露焊点接触介质|热容量小，机械防护少
# loop|地环路怎样影响读数？
假设一块钢制热板与机架相连。接地式探头将测量回路连到热板。如果仪表输入也有对地通路，两处的电位差就可能在回路中产生电流。浮地输入或隔离输入的表现可能不同。需核对仪表允许的共模电压范围和通道间隔离情况。[1]
@ loop|测量端接地且仪表输入对地有通路时，可能形成图示回路。绝缘式测量端可断开焊点与护套之间的连接。[1]
端部绝缘不能证明仪表达到某个安全隔离等级。保护接地必须保留。电机启动时若出现尖峰，可按{thermocouple-noise#diagnosis|读数跳动排查表}定位问题。多个测点共用非隔离模块时，先查说明书确认允许的连接方式，再选端部结构。
# response|响应时间要按相同条件比较
假设试验槽温度从 20 °C 阶跃到 80 °C。测 t63 时，以探头达到 57.8 °C 为终点，测 t90 则要等到 74 °C。同一支探头由此得到两种时间。比较时应统一比例、外径、介质、流速和插入深度。水浴结果不能直接套用到静止空气。可对照{thermocouple-response-time#measured|七种护套外径的响应时间实测数据}。
# faq|常见问题
? 热电偶一定要接地吗？
不需要。塞贝克电压来自两根导体上的温度分布。浮地测量时，仪表可能需要偏置电流通路，应按输入模块接线图配置。[1]
? 气流测温用哪一种？
在洁净、不导电的空气中，如果焊点能承受气流冲击，可以考虑露端式。存在磨蚀或腐蚀时，应选与介质相容的保护结构。[1]如果风道壁比空气热，可比较{thermocouple-measurement-errors#radiation|加装辐射屏蔽罩前后的测温误差}。
? 两种探头为什么都有相同偏差？
共用的参考端传感器或输入设置可能同时影响两支探头。可先核对{cold-junction-compensation|冷端补偿}，再判断问题是否来自测量端结构。`]
},
{
 slug:'tubular-heater-cold-ends',img:4,subject:1,kind:2,refs:['H','E'],tool:'calculators#watt-density',tags:'unheated length terminal pin bend active heating zone cold section 冷端 冷段 弯管 长度',
 title:['Where does the heated length of a tubular element start?','加热管的有效发热长度从哪里起算？'],
 intro:['The active length follows the resistance coil inside the sheath. The straight distance between terminals and the overall outside dimensions of a bent heater cannot tell you where the coil begins.','有效发热长度沿护套内的电阻丝发热段计算。单靠端子间的直线距离和弯管外形尺寸，无法判断电阻丝从哪里开始发热。'],
 body:[`# Read the three dimensions
A typical tubular element has a resistance coil joined to terminal pins and surrounded by compacted insulating powder. A drawing may give overall length including terminals, sheath length without protruding terminals, and heated length between cold sections. For a simple two-ended element, use the last of these for surface loading. [1]
# A U-bend example
Suppose a drawing shows two 250 mm straight sheath legs and a semicircle of 30 mm centerline radius. The developed sheath length is 500 + π × 30, or 594.25 mm. If each end contains 40 mm of unheated sheath and the whole bend is active, the active length is 514.25 mm.
= L = 2 × 250 + π × 30 − 2 × 40 = 514.25 mm
# What to confirm before ordering
Ask the supplier to mark where each cold section ends and whether the bend has uniform loading. A cold section can still conduct heat from the coil. Specify the terminal environment and seal rating separately. If the drawing has several heating zones, calculate each zone from its own power and heated area. [2]`,
`# 读懂三种长度
典型加热管中，电阻丝与引出棒相接，周围填有压实的绝缘粉末。图纸可能同时标有含端子的总长、不含突出端子的护套长度，以及两冷段之间的发热长度。普通双端管计算表面负荷时采用最后一个尺寸。[1]
# U 形管算例
假设图纸给出两段各 250 mm 的直管，半圆弯的中心线半径为 30 mm。护套展开长为 500 + π × 30，即 594.25 mm。若每端冷段长 40 mm 且整个弯段发热，有效发热长度就是 514.25 mm。
= L = 2 × 250 + π × 30 − 2 × 40 = 514.25 mm
# 订货前确认什么
请供应商在图纸上标出每个冷段的终点，确认弯段负荷是否均匀。冷段仍可从发热区导热，所以还要单独确认端子环境和密封件耐温。图纸若有多个发热区，应按各区自身的功率和面积分别计算。[2]`]
},
{
 slug:'cold-junction-compensation',img:3,subject:0,kind:1,refs:['TI','M'],tool:'calculators#cold-junction',tags:'cold junction compensation cjc reference temperature mV voltage 冷端补偿 参考端 毫伏',
 title:['Cold junction compensation with a Type K example','用 K 型算例理解热电偶冷端补偿'],
 intro:['Cold junction compensation accounts for the temperature where thermocouple wires meet the measuring instrument. Convert the terminal temperature to its equivalent voltage, add the measured voltage, then use the same type’s curve to find the hot junction temperature.','冷端补偿要考虑热电偶导线与测量仪表相接处的温度。将端子温度换算为对应热电势，加上实测电压，再用相同分度号的曲线反查测量端温度。'],
 body:[`# Why the terminal matters
The instrument measures the difference between two thermoelectric potentials. A table normally takes the reference junction as 0 °C. When both lead transitions are at a known common temperature, their equivalent voltage can be restored mathematically. [1]
= E(hot, 0) = V(measured) + E(reference, 0)
# A 25 °C terminal block
At 25 °C, the Type K reference voltage is approximately 1.000 mV. A measured difference of 3.096 mV therefore corresponds to 4.096 mV at a 0 °C reference, or about 100 °C. These values are rounded to the nearest microvolt. [2]
# Two checks for a drifting reading
If an instrument already displays a compensated temperature, applying compensation again introduces an error. If the two terminal transitions sit at different temperatures, a single ambient sensor may not represent either one well. Check where the reference sensor sits relative to the terminals and nearby heat sources before adjusting calibration. [1]`,
`# 为什么端子温度很重要
仪表测得的是两端热电势的差值。分度表通常以 0 °C 为参考端。当两根导线的转换接点处于相同的已知温度时，可以用计算方法把对应电压补回去。[1]
= E(测量端, 0) = 实测电压 + E(参考端, 0)
# 端子排为 25 °C 的例子
K 型在 25 °C 时的参考热电势约为 1.000 mV。若实测差值为 3.096 mV，补偿后得到以 0 °C 为参考的 4.096 mV，对应约 100 °C。此处电压四舍五入到微伏。[2]
# 读数漂移先查两件事
若仪表已经显示补偿后的温度，重复补偿会引入误差。若两个接线端温度不同，单个环境温度传感器可能无法代表任一接点。调整校准值之前，先查看参考传感器与端子、附近热源的相对位置。[1]`]
},
{
 slug:'heater-sheath-materials',modified:'2026-12-17',img:5,subject:1,kind:0,refs:['S','H'],tool:'calculators#watt-density',tags:'steel copper stainless corrosion alloy material scale chemistry 护套 不锈钢 铜 材料 腐蚀',
 title:['Choosing a sheath material for an immersion heater','浸入式加热管的护套材料怎么选？'],
 intro:['Choose a sheath against the actual fluid, the local surface temperature and the cleaning cycle. A label such as “water” leaves out mineral content, contaminants, flow and the chemistry of any wash solution.','选择护套要同时考虑实际液体、局部表面温度和清洗周期。仅写“水”会遗漏矿物质含量、污染物、流速和清洗液成分。'],
 body:[`# Build a fluid profile
List the fluid composition and concentration range, contaminants, operating temperature and any change in aeration. Include every cleaning and rinse fluid that will contact the heater. Material guides depend on assumptions about these variables. [1]
# Why two tanks can behave differently
A recirculating tank and a stagnant tank can have identical bulk temperatures. Different flow past the sheath changes heat transfer. Scale can add thermal resistance and increase the temperature at the heater even while the bulk reading stays stable. [2]
For a stainless tube, compare {stainless-steel-heating-element|304L and 316L service conditions and the temperature drop through deposits}. A surface stain can hide a hole, as shown in {tubular-heater-sheath-failure#evidence|two views of the same sheath before and after cleaning}.
# A short specification to send a supplier
|Field|Information to include
|Fluid|Composition, concentration, pH and contaminants
|Operation|Temperature range, flow and duty cycle
|Surface|Active area, power and expected deposits
|Compatibility|Tank alloy, cleaning chemistry and rinse interval
Ask for a written review of each candidate grade against both normal operation and cleaning. If composition varies, define the limits of that variation in the request. A generic material name alone cannot establish corrosion life. [1]`,
`# 先描述接触介质
列明液体成分和浓度范围、污染物、工作温度以及曝气程度的变化。所有会接触加热管的清洗液与漂洗液都应列入。材料选型表的适用性取决于这些条件。[1]
# 为什么两个水槽表现不同
循环水槽与静止水槽的主体温度可能完全相同，但流经护套的速度不同，换热情况也不同。水垢会增加热阻，导致主体温度稳定时，发热体局部温度仍然升高。[2]
若选用不锈钢管，可进一步核对{stainless-steel-heating-element|304L 与 316L 的使用条件及垢层温差}。锈斑下还可能藏着穿孔，见{tubular-heater-sheath-failure#evidence|同一处护套清理前后的两张照片}。
# 发给供应商的工况清单
|项目|建议提供的信息
|介质|成分、浓度、pH 与污染物
|运行|温度范围、流量与通断周期
|表面|有效面积、功率与预计沉积物
|相容性|槽体合金、清洗剂成分和漂洗周期
请供应商分别核对候选牌号在工作和清洗状态下的相容性。若溶液组成会变化，询价时写明变化范围。仅凭材料通用名称无法判断抗腐蚀寿命。[1]`]
},
{
 slug:'thermocouple-millivolts',img:6,subject:0,kind:2,refs:['TI','M'],tool:'calculators#cold-junction',tags:'what is a thermocouple how do thermocouples work used for seebeck principle emf voltage sensitivity output millivolt 原理 塞贝克效应 热电势 灵敏度 工作原理',
 alt:['Two thermocouple wires joined at a bead','两根热电偶丝连接形成焊点'],
 title:['What is a thermocouple and how does it work?','什么是热电偶？它如何测量温度？'],
 intro:['A thermocouple is a temperature sensor made of two different conductors joined at one end. A temperature gradient along the conductors produces a small voltage through the Seebeck effect. The instrument needs both that voltage and the terminal temperature to determine the temperature at the tip.','热电偶是由两根不同导体在一端连接而成的温度传感器。沿导体的温度梯度通过塞贝克效应产生微小电压。仪表要同时知道这个电压和端子温度，才能算出测量端温度。'],
 body:[`# signal|What the meter actually measures
Follow the two wires from the weld to the input terminals. The wires develop different voltages along the same temperature gradient. The meter reads the difference. For homogeneous wires and two terminals at one known temperature, the measurement can be expressed with a single reference function E for the chosen type. [1]
@ meter|Type K at 100 °C with both copper transitions at 25 °C. The meter shows the raw voltage before compensation. [1][2]
= V = E(Tₘ) − E(Tᵣ)
Tₘ is the measuring junction temperature and Tᵣ is the reference temperature. E is tabulated relative to 0 °C. Add E(Tᵣ) to V before looking up the tip temperature. See the {cold-junction-compensation|25 °C terminal example} for the steps. [1]
# output|How many millivolts should a thermocouple produce?
Consider four ideal Type K circuits. The voltages below use the NIST reference function and are rounded to 0.001 mV. The two 100 °C temperature differences give different readings because the curve is nonlinear. [2]
|Tip|Terminals|Raw voltage
|80 °C|80 °C|0.000 mV
|100 °C|25 °C|3.096 mV
|100 °C|0 °C|4.096 mV
|200 °C|100 °C|4.042 mV
Using 4.096 mV per 100 °C as a fixed multiplier would predict 8.192 mV at 200 °C with a 0 °C reference. The curve gives 8.138 mV. A sensitivity in µV/°C describes a local slope. For a wider span use the {type-k-thermocouple|Type K table} or the curve for your actual alloy pair. [2]
# faq|Common questions
? Does zero millivolts mean zero degrees?
No. Both ends can be at 80 °C and the ideal net voltage is still zero. The reading alone cannot establish the temperature or confirm the sensor is healthy.
? What is a thermocouple used for?
Examples include a furnace probe, a refrigerated test chamber and a heated mold. Match the alloy pair to the instrument and the {thermocouple-junction-types|tip construction} to the electrical and mechanical environment.
? Does it need a power supply?
The sensing pair generates its own voltage. A display, transmitter or data acquisition module still needs power to process it. [1]`,
`# signal|仪表实际测量的是什么？
从测量端焊点沿两根偶丝看到输入端子。两根偶丝处于相同温度梯度下，产生的热电势各不相同，电压表读到两者的差值。对于均质偶丝，当两个输入端子处于同一已知温度时，可以用该分度号的参考函数 E 表示读数。[1]
@ meter|K 型测量端为 100 °C，两处转接铜线的位置均为 25 °C。仪表显示补偿前的原始电压。[1][2]
= V = E(Tₘ) − E(Tᵣ)
Tₘ 代表测量端温度，Tᵣ 代表参考端温度。E 以 0 °C 为参考端。先将 E(Tᵣ) 加回 V，再查表得到测量端温度。具体步骤见{cold-junction-compensation|端子温度为 25 °C 的补偿算例}。[1]
# output|热电偶应该输出多少毫伏？
以下四组理想 K 型回路均按 NIST 参考函数计算，结果保留至 0.001 mV。最后两组温差同为 100 °C，但由于曲线非线性，读数有所差异。[2]
|测量端|端子温度|原始电压
|80 °C|80 °C|0.000 mV
|100 °C|25 °C|3.096 mV
|100 °C|0 °C|4.096 mV
|200 °C|100 °C|4.042 mV
如果固定按每 100 °C 对应 4.096 mV 计算，参考端为 0 °C 时，200 °C 的预测值是 8.192 mV。分度表给出的结果是 8.138 mV。以 µV/°C 表示的灵敏度只描述局部斜率。大温区换算应使用{type-k-thermocouple|K 型分度数据}或实际合金组合对应的曲线。[2]
# faq|常见问题
? 电压为零就代表零摄氏度吗？
不一定。两端都是 80 °C 时，理想净电压也为零。单靠这一读数既无法确定温度，也无法确认传感器完好。
? 热电偶用于哪些场景？
常见场景包括炉温测量、低温试验箱及加热模具。合金组合应匹配仪表，{thermocouple-junction-types|端部结构}则要适应现场的电气和机械环境。
? 热电偶需要供电吗？
偶丝本身即可产生电压。显示仪、变送器或数据采集模块处理信号时仍需供电。[1]`]
},
{
 slug:'immersion-heater-sizing',modified:'2026-12-17',img:7,subject:1,kind:1,refs:['Q','H','LV','FL'],tool:'calculators#heat-up',tags:'immersion heater sizing calculator suppliers specification quote heat up tank liquid water mass energy specific heat kW power heating time 水箱 升温 功率计算器 比热容 浸入式加热管',
 alt:['Immersed tubular heater in a water tank','水箱内的浸入式加热管'],
 title:['Immersion heater sizing calculator for liquid tanks','浸入式加热器功率计算器与水箱选型算例'],
 intro:['Heating 20 kg of water by 40 °C in 30 minutes takes 1.858 kW for the water alone. Add the vessel and average losses during heat-up, then compare that total with the power needed to hold temperature. Size for the larger load when the two duties occur separately.','30 分钟内让 20 kg 水升温 40 °C，水本身需要 1.858 kW。再计入容器与升温阶段的平均散热，与维持温度所需的总功率比较。两个工况分开运行时，取较大值。'],
 body:[`# sizing|How many kilowatts does the tank need?
Use mass in kilograms, specific heat in kJ/(kg·K), temperature rise in °C and elapsed time in minutes. Enter zero vessel mass for a liquid-only estimate. The model assumes constant heat capacities, uniform temperatures and no phase change. [1]
For a continuous stream, use the {inline-immersion-heater|inline heater calculation} with the rise across one pass.
! heat-up
# example|A 20 kg water batch in a 5 kg vessel
Take a 20 to 60 °C cycle. Assume water at 4.18 kJ/(kg·K), a vessel at 0.50 kJ/(kg·K) and 0.30 kW of average heat loss. Divide stored energy by the heat-up time in seconds. [1]
= P = (m₁c₁ + m₂c₂) × ΔT ÷ (60 × minutes) + losses
|Contribution|Calculation|Result
|Liquid|20 × 4.18 × 40|3,344 kJ
|Vessel|5 × 0.50 × 40|100 kJ
|Stored heat rate|3,444 ÷ 1,800|1.913 kW
|With losses|1.913 + 0.300|2.213 kW
@ duties|Worked example for the same batch. A separate 1.60 kW holding load falls below start-up demand. With continuous make-up water, the holding load could instead be the larger one. [1]
If the holding demand is 2.80 kW, it governs. If water enters during start-up, account for that concurrent flow in the start-up balance. The calculator compares two separate duties and does not model changing flow or evaporation.
# checks|Can the element transfer that much heat?
Two heaters with the same power can have different {tubular-heater-watt-density|surface loads}. Check the active area, fluid, flow, fouling and sheath compatibility. Confirm the minimum liquid level and independent overtemperature protection for the {immersion-heater|chosen mounting arrangement}. [2][3]
# quote|What should I send a heater supplier?
For comparable quotations, give each supplier the same operating envelope. Ask them to identify assumptions, the proposed sheath alloy, active length, watt density and assembly ratings. For a flanged bundle, provide a drawing showing removal space. [3][4]
|Item|Information to include
|Fluid|Composition, concentration, contaminants and flow
|Duty|Batch mass, start and target temperatures, time and holding load
|Tank|Minimum level, connection, design pressure and clearance
|Supply|Available voltage, phase and control method
If a {pid-temperature-controller|PID controller} will regulate the tank, specify its output type so the supplier can match the power switching hardware.
# faq|Common questions
? Can I enter a volume in gallons?
Convert to mass using the fluid density at the filling temperature. For example, 10 US gallons is about 37.85 L, approximately 37.85 kg for water at an assumed 1 kg/L.
? What changes if I halve the heat-up time?
The rate for stored heat doubles. Re-estimate heat loss separately because the heating cycle has changed. [1]
? Is this the electrical nameplate rating I should order?
It is a thermal requirement. Account for heat transfer efficiency, available voltage, controls and operating margin with the equipment designer. [2][3]`,
`# sizing|储罐需要多少千瓦？
质量用 kg，比热容用 kJ/(kg·K)，温升用 °C，时间用分钟。只计算液体时，容器质量填零。假设比热容恒定、温度均匀，且没有相变。[1]
若液体连续流过加热器，按单程温升做{inline-immersion-heater|管道加热功率计算}。
! heat-up
# example|20 kg 水与 5 kg 容器的升温算例
从 20 °C 升到 60 °C。假设水的比热容为 4.18 kJ/(kg·K)，容器为 0.50 kJ/(kg·K)，升温期间平均散热为 0.30 kW。将蓄热量除以用秒表示的升温时间。[1]
= P = (m₁c₁ + m₂c₂) × ΔT ÷ (60 × 分钟数) + 散热功率
|项目|计算|结果
|液体|20 × 4.18 × 40|3,344 kJ
|容器|5 × 0.50 × 40|100 kJ
|蓄热功率|3,444 ÷ 1,800|1.913 kW
|计入散热|1.913 + 0.300|2.213 kW
@ duties|同一批次的工况对比。独立维持工况若需 1.60 kW，升温阶段需求更高。若持续补冷水，维持工况也可能需要更高功率。[1]
若维持工况需要 2.80 kW，就应按这个较大值核算。若在升温期间已开始补水，同期的补水负荷也要计入升温热平衡。计算器比较两个独立工况，未模拟变流量或蒸发。
# checks|加热管能传递这么多热量吗？
功率相同的加热管，{tubular-heater-watt-density|表面负荷}可能不同。核对有效面积、介质、流速、结垢和护套相容性。根据{immersion-heater|实际安装方式}核实最低液位与独立超温保护。[2][3]
# quote|向加热器供应商询价要提供什么？
给不同供应商同一组工况，报价才便于比较。请对方注明选型假设、护套合金、有效发热长度、表面功率密度和总成额定参数。法兰管束还应附图说明抽出空间。[3][4]
|项目|需提供的资料
|介质|成分、浓度、杂质和流动情况
|工况|批次质量、初温、目标温度、时间和维持功率
|槽体|最低液位、接口、设计压力及空间
|电源|供电电压、相数和控制方式
如果使用 {pid-temperature-controller|PID 温控器}调节槽温，还应注明输出类型，便于供应商匹配功率开关器件。
# faq|常见问题
? 能直接填加仑数吗？
先用加注温度下的密度换算质量。例如 10 美制加仑约为 37.85 L，假设水的密度是 1 kg/L，质量约为 37.85 kg。
? 升温时间减半会怎样？
蓄热所需功率加倍。升温过程发生变化，应单独重新估算散热。[1]
? 可以按结果直接订购相同铭牌功率的加热器吗？
计算结果表示热功率需求。还要与设备设计人员核对传热效率、供电电压、控制方式和运行余量。[2][3]`]
},
{
 slug:'type-k-thermocouple',modified:'2026-12-17',img:8,subject:0,kind:2,refs:['M','IEC','TI','TESTO'],tool:'reference-tables',tags:'K type temperature thermocouple accuracy tolerance class 1 2 output chart voltage sensor probe nickel K型 热电偶 误差 允差 等级 精度 温度范围 毫伏表',
 alt:['Yellow thermocouple plug and braided lead','黄色热电偶插头与编织护套引线'],
 title:['Type K thermocouple range, accuracy and millivolt chart','K 型热电偶的量程、精度和毫伏分度表'],
 intro:['The NIST Type K reference function covers −270 to 1,372 °C. A finished probe can have a much narrower rating. For example, Testo specifies −60 to 800 °C for its 0602 2693 probe. At 100 °C, an ideal Type K pair produces 4.096 mV with a 0 °C reference.','NIST 的 K 型热电偶参考函数覆盖 −270 至 1,372 °C。成品探头的额定范围可能窄得多，例如德图 0602 2693 的标称量程是 −60 至 800 °C。参考端为 0 °C 时，理想 K 型偶在 100 °C 下输出 4.096 mV。'],
 body:[`# limits|Which temperature range applies?
A Type K thermocouple pairs a nickel-chromium positive leg with a nickel-aluminum negative leg, traditionally called {chromel-alumel-thermocouple|Chromel and Alumel}. The letter selects the voltage curve. It does not specify the insulation, protection tube, transition seal or cable. [1][3]
@ range|The Testo example is one assembly. At 900 °C the reference curve is still defined, but this particular probe is outside its specified measuring range. [1][4]
Before selecting a probe, check the continuous and short-duration ratings for each part in its actual location. A hot junction in a furnace and a cable outside the furnace see very different temperatures. Check the input module's range separately.
# chart|Type K millivolts at a 0 °C reference
These selected ITS-90 values come from NIST Monograph 175, chapter 7. They are rounded to the nearest microvolt. The Fahrenheit column represents the same measuring temperatures, with the reference held at 32 °F. [1]
|Tip (°C)|Tip (°F)|Output (mV)
|−200|−328|−5.891
|−100|−148|−3.554
|0|32|0.000
|100|212|4.096
|200|392|8.138
|400|752|16.397
|500|932|20.644
|800|1,472|33.275
|1,000|1,832|41.276
|1,200|2,192|48.838
|1,372|2,501.6|54.886
# accuracy|How accurate is a Type K thermocouple?
A tolerance class limits permissible initial deviation over a stated interval. For the positive temperatures below, TI's Table 1-4 gives the larger of 1.5 °C and 0.004 times temperature in °C for Class 1, or 2.5 °C and 0.0075 times temperature for Class 2. Confirm the specified standard and grade on the order. [2][3]
|Temperature|Class 1|Class 2
|100 °C|±1.5 °C|±2.5 °C
|500 °C|±2.0 °C|±3.75 °C
|800 °C|±3.2 °C|±6.0 °C
At 500 °C the Class 1 percentage term gives 2.0 °C, so it governs. A process needing ±2 °C overall would have no worst-case allowance left for the instrument, {cold-junction-compensation|reference sensor}, cable or installation. Check calibration and drift before assigning a system accuracy. For furnace service, compare {type-k-vs-type-n-thermocouple-drift#time|Type K and N drift after 200 and 400 hours} at the same probe diameter.
# faq|Common questions
? Are all Type K probes interchangeable?
They share a nominal curve. Check junction style, temperature rating, immersion depth, polarity and connector compatibility. A Type K plug alone cannot establish those limits.
? Can a Type K probe replace a Type J?
Only if the whole measurement chain supports the change. At 100 °C and a 0 °C reference, Type J gives 5.269 mV. See the {type-k-j-t-thermocouples|K, J and T comparison}. [1]
? Why does my meter show 3.096 mV at 100 °C?
With the terminals at 25 °C, their Type K equivalent is about 1.000 mV. The raw reading is the difference. Use the {thermocouple-millivolts|voltage examples} to distinguish raw and corrected readings. [1][3]`,
`# limits|应该看哪一个温度范围？
K 型热电偶正极为镍铬合金，负极为镍铝系合金，传统名称分别是{chromel-alumel-thermocouple|Chromel 和 Alumel}。分度号决定电压曲线，绝缘层、保护管、过渡密封和电缆的耐温需要另外确认。[1][3]
@ range|图中德图探头仅为一个型号示例。900 °C 仍可查到分度数据，却已超出这支探头的额定测量范围。[1][4]
选型时，按各部件所在位置分别确认长期与短时额定温度。炉内焊点和炉外电缆承受的温度可能相差很大，仪表输入模块的量程也要单独核对。
# chart|参考端为 0 °C 的 K 型毫伏分度表
下表按 NIST 第 175 号专著第 7 章的 ITS-90 参考函数计算，取至最接近的微伏。华氏列与摄氏列表示同一测量端温度，参考端保持在 32 °F。[1]
|测量端 (°C)|测量端 (°F)|输出 (mV)
|−200|−328|−5.891
|−100|−148|−3.554
|0|32|0.000
|100|212|4.096
|200|392|8.138
|400|752|16.397
|500|932|20.644
|800|1,472|33.275
|1,000|1,832|41.276
|1,200|2,192|48.838
|1,372|2,501.6|54.886
# accuracy|K 型热电偶的精度是多少？
允差等级限定指定温区内的初始允许偏差。按 TI 表 1-4，在下列正温测点，1 级取 1.5 °C 和摄氏温度乘以 0.004 中的较大值，2 级取 2.5 °C 和摄氏温度乘以 0.0075 中的较大值。订货时应核对采用的标准和等级。[2][3]
|温度|1 级|2 级
|100 °C|±1.5 °C|±2.5 °C
|500 °C|±2.0 °C|±3.75 °C
|800 °C|±3.2 °C|±6.0 °C
在 500 °C 时，1 级的比例项为 2.0 °C，取该值。若工艺要求整套系统控制在 ±2 °C 以内，按最坏情况估算，仪表、{cold-junction-compensation|参考端传感器}、电缆和安装偏差已没有余量。评估系统精度还应考虑校准结果和漂移。评估炉温探头时，可对比{type-k-vs-type-n-thermocouple-drift#time|同直径 K 型与 N 型探头在 200 和 400 小时后的漂移}。
# faq|常见问题
? 所有 K 型探头都能互换吗？
它们共用一条标称分度曲线。替换前还要检查测量端形式、额定温度、浸入深度、极性与连接器匹配性。单看 K 型插头无法确认这些条件。
? K 型可以替代 J 型吗？
整条测量链支持变更时才可以。参考端为 0 °C 时，J 型在 100 °C 下输出 5.269 mV，详见{type-k-j-t-thermocouples|K、J、T 型对比}。[1]
? 为什么测量端为 100 °C 时只读到 3.096 mV？
若端子处于 25 °C，对应的 K 型热电势约为 1.000 mV，原始读数是两端电势差。可对照{thermocouple-millivolts|毫伏算例}区分补偿前后的读数。[1][3]`]
},
{
 slug:'immersion-heater',modified:'2026-12-17',img:9,subject:1,kind:0,refs:['H','PL','FL','OT','LV','Q'],tool:'calculators#heat-up',tags:'what is an immersion heater how does work electric industrial water oil liquid tank heating flange screw plug over the side 浸入式加热器 浸入式加热管 法兰 螺纹 水箱 加热原理',
 alt:['Tubular immersion elements mounted on a circular flange','安装在圆形法兰上的管状浸入式元件'],
 title:['What is an immersion heater and how does it work?','什么是浸入式加热器？它如何工作？'],
 intro:['An electric immersion heater transfers heat directly to a fluid through the outside of a heated element. In a common tubular design, an insulated resistance coil heats a metal sheath. The liquid touches the sheath while the coil stays electrically separated from the liquid.','电浸入式加热器通过发热元件的外表面直接向流体传热。常见管状结构中，电阻丝发热并将热量传至金属护套。液体与护套接触，电阻丝与液体之间保持电气绝缘。'],
 body:[`# operation|Follow the heat from wire to water
Current heats a resistance coil inside a metal tube. Compacted magnesium oxide conducts heat to the tube and electrically insulates the coil. The liquid carries heat away from the sheath by natural or forced convection. A domestic hot-water cylinder and an industrial process tank can use this same principle, but their connection, pressure and control requirements differ. [1][2]
@ tank|Side-entry liquid heater, shown schematically. The active portion stays below the lowest operating liquid level and above sediment. [5]
For a liquid-service element, the lowest level during draining, pumping or agitation matters more than the normal fill line. Exposing an active section to air can overheat it even when the measured bulk liquid is cool. Check the manufacturer's required coverage, low-level protection and independent high-temperature limit. [5]
Compare {immersion-heater-with-temperature-control|integral and remote temperature control} using the outlet reading. For a {laboratory-immersion-heater|laboratory bath}, check how the working load changes liquid level and circulation.
# mounting|Three ways to mount an industrial immersion heater
|Mount|Typical reason to choose it|Check first
|{screw-plug-immersion-heater|Screw plug}|A threaded tank coupling is available|Thread, sealing and removal space
|{flanged-immersion-heater|Flange}|A mating flange accepts an element bundle|Pressure and temperature ratings, gasket and withdrawal length
|{over-the-side-immersion-heater|Over the side}|An open tank has top access|Support, clearances and lowest liquid level
A flange alone does not establish a pressure rating. Check the complete assembly against the tank design. Top-entry designs may also need extra clearance for a lid or agitator. [2][3][4]
For {oil-immersion-heater|oil tanks}, check cold-start viscosity before choosing a bundle.
For multi-stage systems, check {industrial-immersion-heater|line current at each load step} against the supplier’s schedule.
# sizing|How much power does a water tank need?
Suppose a batch contains 50 kg of water at 20 °C. To reach 60 °C in 30 minutes, take the specific heat as 4.18 kJ/(kg·K) and ignore tank mass and losses for the first estimate. [6]
= 50 × 4.18 × 40 ÷ 1,800 = 4.64 kW
A 5 kW heater would leave about 0.36 kW for everything else. If the tank and losses require another 0.60 kW on average, the target needs about 5.24 kW. Check the {immersion-heater-sizing|start-up and holding loads} separately. These are illustrative loads, not a product rating.
# faq|Common questions
? Can a water heater be used for oil?
Do not assume the same element is suitable. Oil viscosity, flow, permissible film temperature and {heater-sheath-materials|sheath compatibility} affect the choice. Verify the allowable {tubular-heater-watt-density|surface watt density} for the specific fluid. [2][3]
? Why can a submerged heater still overheat?
Scale or sludge can impede heat transfer. A sensor in the tank measures the bulk fluid, which can be much cooler than the covered section of sheath. [2][5] See {tubular-heater-watt-density-vs-service-life#failure|how much hard water passed through a heater before each of three burnouts}.
? Is an immersion heater the same as a tubular heater?
Immersion describes how the heater contacts the fluid. Tubular describes its construction. Tubular elements also heat air and solid parts. [1]`,
`# operation|热量怎样从电阻丝传到水里？
电流通过金属管内的电阻丝产生热量。压实的氧化镁将热量传给护套，同时使电阻丝与护套绝缘。液体通过自然或强制对流带走热量。家用储水罐与工业工艺槽可以采用同样的原理，但接口、压力和控制要求各不相同。[1][2]
@ tank|侧装液体加热器示意图。有效发热段应位于最低工作液位以下、沉积层以上。[5]
液用元件选型时，应关注放液、抽送或搅拌过程中的最低液位。即使主体液温仍很低，露出水面的发热段也可能过热。应核对制造商规定的浸没深度、低液位保护和独立超温限制要求。[5]
用出口读数比较{immersion-heater-with-temperature-control|内置与远置温控方案}。对于{laboratory-immersion-heater|实验室浴槽}，还要看放入工件后液位和循环如何变化。
# mounting|工业浸入式加热器的三种安装方式
|安装方式|典型选择理由|首先核对
|{screw-plug-immersion-heater|螺纹式}|槽壁已有螺纹接头|螺纹、密封及拆卸空间
|{flanged-immersion-heater|法兰式}|设备有匹配的管束安装法兰|温压等级、垫片和抽出长度
|{over-the-side-immersion-heater|槽边挂入式}|敞口槽顶部可以进入|支撑、间距与最低液位
仅凭法兰形式无法确定耐压等级，需按储罐设计核对总成。顶部装入时还应为盖板或搅拌器留出空间。[2][3][4]
若用于{oil-immersion-heater|油槽}，选管束前应核对冷启动黏度。
采用多级加热时，可按供应商的功率分级表核对{industrial-immersion-heater|各级投入后的线电流}。
# sizing|一个水箱需要多大功率？
假设水箱中有 50 kg 水，初温 20 °C，目标是 30 分钟内升至 60 °C。取水的比热容为 4.18 kJ/(kg·K)，初算暂不考虑容器吸热和散热。[6]
= 50 × 4.18 × 40 ÷ 1,800 = 4.64 kW
若使用 5 kW 加热器，留给其他热负荷的功率约为 0.36 kW。如果容器吸热与热损失平均还需要 0.60 kW，目标总功率约为 5.24 kW。还需分别核算{immersion-heater-sizing|启动和保温负荷}。这些数据仅用于演示计算。
# faq|常见问题
? 水用加热管能直接加热油吗？
要重新核对。油的黏度、流动性、允许油膜温度以及{heater-sheath-materials|护套相容性}都会影响选型，还要核对该介质允许的{tubular-heater-watt-density|表面功率密度}。[2][3]
? 加热管浸在水里为什么还会过热？
水垢和污泥会阻碍传热。槽内传感器测到的是主体液温，可能比被沉积物覆盖部位的护套温度低很多。[2][5]一项硬水试验记录了{tubular-heater-watt-density-vs-service-life#failure|三次烧断前各自的累计过水量}。
? 浸入式加热器和管状加热器是一回事吗？
浸入式描述加热器与流体的接触方式，管状描述元件结构。管状元件也能用于加热空气或固体零件。[1]`]
},
{
 slug:'thermocouple-extension-wire',img:10,subject:0,kind:0,refs:['IEC3','WIRE','TI','M'],tool:'calculators#cold-junction',tags:'how to extend connect wire thermocouple wiring cable extension compensating connector polarity KX copper splice terminal 延长 导线 补偿导线 热电偶线 补偿线 接线 极性 铜线',
 alt:['Two pairs of insulated conductors in extension cables','两组带绝缘层的延长线芯'],
 title:['How to extend thermocouple wire without shifting the reference junction','热电偶怎样延长接线，才能保持参考端位置？'],
 intro:['Use a compatible pair of extension or compensating conductors from the probe to the instrument’s reference terminals. Match the thermocouple type, preserve polarity and check the temperature limits at both ends of the cable. For Type K, KX is a common extension designation.','从探头到仪表参考端，应使用匹配的延长型或补偿型导线。核对分度号、保持极性一致，并检查电缆两端的温度是否符合规格。K 型热电偶常用的延长型导线标记为 KX。'],
 body:[`# cable|Which wire belongs in each part of the circuit?
The instrument compensates for the transition from the thermocouple circuit to its copper input. Keep the two transition points at the temperature measured by the reference sensor. A junction box at a different temperature can cause an offset if the cable changes to copper there. [1][3]
@ cable|Ideal Type K circuit with a 50 °C splice and 25 °C input. The colors distinguish paths and do not specify an insulation standard. [2][3]
|Conductor pair|Function|Selection check
|Thermocouple grade|Forms the sensing junction|Alloy pair and service range
|Extension grade, such as KX|Extends the matching pair to the input|Cable tolerance and insulation rating
|Compensating cable|Uses substitute alloys with a specified EMF match|Exact type and permitted temperature interval
IEC 60584-3 covers identification and manufacturing tolerances for extension and compensating cables within its scope. A jacket can impose a lower limit than the conductor pair. For example, Tempco lists 105 °C insulation for its PVC KX model TCWR-1026. This is a cable limit, independent of the {type-k-thermocouple|Type K reference range}. [1][2]
# copper|What happens if I extend a Type K probe with copper?
Assume an ideal tip at 100 °C, both splices at 50 °C and both instrument terminals at 25 °C. With matched KX, the raw voltage is approximately 4.096 − 1.000 = 3.096 mV. Now replace the whole extension run with ordinary copper. The reference transitions move to the 50 °C box. [3][4]
|Quantity|Matched KX|Copper pair
|Raw reading|3.096 mV|2.073 mV
|Instrument adds at 25 °C|1.000 mV|1.000 mV
|Corrected result|4.096 mV|3.073 mV
The copper run leaves a deficit of about 1.023 mV. The instrument compensates for 25 °C while the transitions are at 50 °C. If the box and terminals happen to be at the same temperature during a bench check, the error can disappear and then return in service. [3][4]
Trace the {type-k-thermocouple-wiring|Type K wiring diagram} from the tip to the input. For a K circuit, compare {type-k-thermocouple-wire|wire gauges and insulation ratings} before choosing the cable.
# faq|Common questions
? How do I check a connection before commissioning?
Trace the positive and negative legs through every connector. Match the cable markings and pin alloys to the probe, confirm the input type and locate the {cold-junction-compensation|reference sensor}. Confirm readings at a known temperature with the junction box at a representative operating temperature. [1][2]
? Which Type K extension wire is positive?
On the ANSI KX example in Tempco's catalog, yellow is positive and red is negative. Color systems vary. Verify the manufacturer's legend and terminal markings first. [2]
? How long can the extension be?
Check the instrument's maximum source resistance, the loop resistance for the selected wire gauge and length, and the electrical noise along the route. Cable length alone does not determine accuracy.`,
`# cable|测量回路各段应该用什么线？
仪表要补偿热电偶回路转接到铜输入端时产生的参考端效应。两处转接点都应处于参考端传感器测得的温度。若在温度不同的接线盒就换成铜线，会引入偏差。[1][3]
@ cable|理想 K 型回路，接线盒为 50 °C，仪表端为 25 °C。图中颜色仅区分线路，不代表绝缘层色标。[2][3]
|导体组合|作用|选型检查
|热电偶级偶丝|构成测量端|合金组合与使用温区
|延长型导线，如 KX|将相应合金对延续至输入端|允差与绝缘层耐温
|补偿型导线|用替代合金在规定温区内匹配热电势|具体型号与允许温区
IEC 60584-3 规定了适用范围内延长型和补偿型电缆的标识及制造允差。绝缘层的温度限制可能更低。例如 Tempco 目录中 PVC 绝缘的 KX 型 TCWR-1026 耐温为 105 °C。这个电缆限值应与{type-k-thermocouple|K 型分度范围}分开核对。[1][2]
# copper|用铜线延长 K 型热电偶会怎样？
假设测量端为 100 °C，接线盒内两个接点均为 50 °C，仪表两端子均为 25 °C。用理想匹配的 KX 线时，原始电压约为 4.096 − 1.000 = 3.096 mV。若将整段延长线换成普通铜线，参考端就移到了 50 °C 的接线盒。[3][4]
|项目|匹配的 KX 线|普通铜线
|原始读数|3.096 mV|2.073 mV
|仪表按 25 °C 加回|1.000 mV|1.000 mV
|补偿结果|4.096 mV|3.073 mV
铜线方案的结果少了约 1.023 mV。实际转接点为 50 °C，仪表却按 25 °C 补偿。若台架检查时接线盒和仪表恰好同温，误差可能暂时消失，投入运行后又出现。[3][4]
先沿{type-k-thermocouple-wiring|K 型接线图}从测量端追踪到仪表输入。K 型回路选线前请比较{type-k-thermocouple-wire|线径和绝缘耐温值}。
# faq|常见问题
? 投用前如何核对热电偶接线？
逐段追踪正负两极，核对电缆标记和接插件合金是否与探头匹配，确认输入分度号并找到{cold-junction-compensation|参考端传感器}。让接线盒处于接近实际工况的温度，再用已知温度点核对读数。[1][2]
? K 型延长线哪根是正极？
在 Tempco 目录给出的 ANSI KX 示例中，黄色为正极，红色为负极。不同色标体系有差异，应先查制造商图例和端子标记。[2]
? 热电偶延长线最长可以接多远？
核对仪表允许的最大信号源电阻、线径与长度对应的回路电阻，以及沿线的电气干扰。单靠长度无法判断测量精度。`]
},
{
 slug:'cartridge-heater-mounting',modified:'2026-12-17',img:11,subject:1,kind:0,refs:['MET','FIT','CA'],tool:'calculators#cartridge-fit',tags:'cartridge heater mounting installation install how to bore hole size tolerance clearance mold die fit watt density 单头加热管 模具 加热棒 孔径 单端 间隙 安装 配合',
 alt:['Cartridge heater beside the machined bore in a metal block','单头加热棒与金属块上的加工孔'],
 title:['Cartridge heater mounting and bore fit','单头加热棒安装与孔径配合怎么算？'],
 intro:['For a cartridge heater in a metal block, calculate the largest diametral clearance by subtracting the smallest heater diameter from the largest bore. Use dimensions on the heated section. The acceptable fit depends on watt density, block temperature and the manufacturer’s data for that heater series.','单头加热棒装入金属块时，最大直径间隙等于最大孔径减去最小棒径。棒径应取发热段尺寸。允许间隙取决于表面功率密度、金属块温度以及对应产品系列的制造商数据。'],
 body:[`# bore|What size hole does a 10 mm cartridge heater need?
A cartridge heater is a cylindrical heating element designed to transfer heat through its sheath. In a mold, the path from that sheath to the bore wall affects the internal wire temperature. Two rods with the same nominal diameter can have different manufacturing tolerances. [1][2]
@ bore|Cross section with an exaggerated gap. The difference between diameters equals the sum of the two opposite gaps along a diameter.
The {metric-cartridge-heater|metric diameter table} for Tempco's Hi-Density series lists 9.93 ± 0.05 mm for the nominal 10 mm size. Assume a drawing calls for a 10.01 ± 0.01 mm bore. This bore is a calculation example, not a recommended machining tolerance. [1]
|Dimension|Smallest|Largest
|Heated sheath|9.88 mm|9.98 mm
|Illustrative bore|10.00 mm|10.02 mm
|Diametral clearance|0.02 mm|0.14 mm
The tightest combination is 10.00 − 9.98 = 0.02 mm. The loosest is 10.02 − 9.88 = 0.14 mm. Use the latter when checking the maximum fit on the manufacturer's chart. Even if the rod were perfectly centered, each radial gap would be only half the diametral clearance. [2]
! cartridge-fit
For the smaller preset, see how a {miniature-cartridge-heater|⅛ inch heater drawing} translates into metric limits.
# load|Check the clearance against the heat load
Trace the {cartridge-heater|active zone on the heater drawing} before measuring the bore.
Consider an illustrative 200 W, 100 mm heater. For the standard Type N termination in Tempco's example, the cold lengths are 9.5 and 6.4 mm. That leaves 84.1 mm of active length. With a representative diameter of 9.93 mm, the mean surface loading is 7.62 W/cm². [2]
= 200 ÷ (π × 0.993 × 8.41) ≈ 7.62 W/cm²
On Figure 1 of the metric guide, locate 0.14 mm on the fit axis. Read across to the applicable block temperature curve, then down to the watt density axis. At the same fit, the 600 °C curve permits less loading than the 400 °C curve. The chart assumes oxidized mild steel with the temperature sensor 12.5 mm from the heater. An aluminum tool requires its own check. [2]
# faq|Common questions
? How should the bore be prepared?
Check the specified diameter, straightness and finish along the full heated section. Tempco recommends reamed holes for close fits and through holes where practical for removal. Check the lead exit and service clearance on the drawing. [3]
? Can I measure the rod at the end?
An unheated end can be smaller after swaging. Use the heated portion and confirm its limits on the drawing. See {tubular-heater-cold-ends|active and unheated lengths} for the distinction. [2]
? What if a larger gap exceeds the chart limit?
Recheck actual dimensions and the {tubular-heater-watt-density|surface loading}. Options to review with the supplier include improving fit, distributing the power over more elements or increasing heated length. [2]`,
`# bore|标称 10 mm 的单头加热棒应该配多大的孔？
单头加热棒是通过护套向外传热的圆柱形加热元件。用于模具时，护套到孔壁之间的传热条件会影响内部电阻丝温度。标称直径相同的两支加热棒，实际制造公差可能不同。[1][2]
@ bore|截面示意图将间隙放大。沿同一直径方向，两侧间隙之和等于孔径与棒径之差。
Tempco 的{metric-cartridge-heater|公制 Hi-Density 系列尺寸表}中，标称 10 mm 的实际棒径为 9.93 ± 0.05 mm。假设一张图纸要求孔径 10.01 ± 0.01 mm。此处孔径仅为演算假设，不能作为通用加工公差。[1]
|尺寸|最小值|最大值
|发热段护套|9.88 mm|9.98 mm
|示例孔径|10.00 mm|10.02 mm
|直径间隙|0.02 mm|0.14 mm
最紧配合为 10.00 − 9.98 = 0.02 mm。最松配合为 10.02 − 9.88 = 0.14 mm。核对厂商曲线上的最大配合间隙时取后者。即使棒体完全居中，每侧径向间隙也只有直径间隙的一半。[2]
! cartridge-fit
较小规格的算例见{miniature-cartridge-heater|⅛ 英寸微型加热棒图纸的公制换算}。
# load|结合热负荷检查配合间隙
测量安装孔之前，先在{cartridge-heater|单头加热管图纸}上确定发热段位置。
假设加热棒功率为 200 W，总长为 100 mm。按 Tempco 算例中的标准 N 型引出结构，两端冷段分别为 9.5 和 6.4 mm，有效发热长度为 84.1 mm。取代表性外径 9.93 mm，平均表面功率密度为 7.62 W/cm²。[2]
= 200 ÷ (π × 0.993 × 8.41) ≈ 7.62 W/cm²
在公制选型指南图 1 的间隙轴上找到 0.14 mm，水平移动到对应的金属块温度曲线，再向下读取功率密度。同一间隙下，600 °C 曲线允许的负荷小于 400 °C 曲线。该图的条件是表面氧化的低碳钢块，测温点距加热棒 12.5 mm。铝模具需要单独校核。[2]
# faq|常见问题
? 安装孔应该怎样加工？
按图纸检查整个发热段对应孔位的直径、直线度和表面质量。Tempco 建议紧密配合时使用铰孔，结构允许时采用通孔以方便拆卸。还应核对引线出口及检修空间。[3]
? 能在棒端测量直径吗？
缩管工艺可能让不发热的端部直径偏小。应根据图纸确认发热段范围，并在发热段测量。可参考{tubular-heater-cold-ends|发热段与冷段的区别}。[2]
? 间隙偏大，超过曲线允许范围时怎么办？
先核对实测尺寸与{tubular-heater-watt-density|表面功率密度}。可与供应商讨论改善配合、增加元件数量以分摊功率，或延长有效发热段。[2]`]
},
{
 slug:'thermocouple-calibration',img:12,subject:0,kind:1,refs:['NC','UN','EU','M'],tool:'calculators#temperature-error',tags:'thermocouple calibration procedure how to calibrate a thermocouple error correction dry block bath uncertainty reference thermometer 热电偶校准 干体炉 检定 示值误差 修正值',
 alt:['Two probes in a machined dry-block insert','插入干体炉均温块的两支探头'],
 title:['Thermocouple calibration by comparison','热电偶比较校准与示值误差计算'],
 intro:['For a complete thermocouple channel, compare its reading with a calibrated reference thermometer in the same stable temperature zone. Subtract the corrected reference value from the indication to get the error. A channel that reads 100.80 °C at a reference of 100.10 °C reads 0.70 °C high.','校准完整热电偶通道时，把探头与已校准的参考温度计放在同一稳定温区。用通道示值减去修正后的参考温度，即得示值误差。参考值为 100.10 °C、示值为 100.80 °C，表示偏高 0.70 °C。'],
 body:[`# scope|What is being calibrated?
NIST describes comparison and fixed-point calibrations. An industrial comparison can cover different parts of the measurement chain. Identify the probe, cable, readout and channel before selecting a method. [1][2]
|Scope|Reference quantity|What the result covers
|Probe|Known temperature and reference junction|Sensor EMF at the test points
|Indicator|Simulated electrical input|Instrument response in the selected mode
|Installed pair|Reference thermometer|Combined probe and readout under test
A simulator can verify a Type K input against the {type-k-thermocouple|Type K curve} while leaving the probe outside the test. Record whether the simulator and indicator compensate for the reference junction. [3][4]
# comparison|How to compare the full channel
Use a suitable bath or dry block with characterized uniformity. Locate the sensing regions close together within the uniform zone. Different probe constructions can put those regions at different distances from the ends. Use the immersion requirements for each probe and the source. [2]
@ bath|Both sensing regions lie in the same stable zone. The block setpoint controls the source. The calibrated reference supplies the comparison temperature. [1][2]
At each selected point, wait for both readings to stabilize under the lab procedure. Record paired readings and the reference correction. Repeat at points spanning actual use. Retain as-found results before adjustment and identify any later as-left results separately.
# error|Error and correction have opposite signs
! temperature-error
These are illustrative paired readings in °C. The reference column already includes its applicable certificate correction.
|Reference|Indication|Error|Correction
|25.00|25.20|+0.20|−0.20
|100.10|100.80|+0.70|−0.70
|199.90|199.60|−0.30|+0.30
At the middle point, 100.80 − 0.70 gives 100.10 °C. Applying the same correction at the top point would increase the error. Consider reference uncertainty, repeatability, source uniformity, drift and immersion effects before making a conformity decision. [2][3] If the installed depth differs from the calibration depth, see {thermocouple-measurement-errors#depth|how three used Type K probes responded to a change in immersion}.
# faq|Common questions
? Can a single ice point verify the whole range?
One point can reveal an offset there. It cannot characterize the change of error across the working span.
? What should I keep with the readings?
Keep equipment IDs, settings, reference traceability, immersion details, paired readings, uncertainty and the decision rule if a conformity statement is needed. [2][3]
? Does a continuity check count as calibration?
Continuity checks for a conductive path. A {how-to-test-a-thermocouple|diagnostic test} alone cannot establish a temperature correction.`,
`# scope|校准对象包括哪些部分？
NIST 介绍了比较法与固定点法。工业现场的比较校准可针对不同环节，选方法之前应记录探头、线缆、显示仪及通道编号。[1][2]
|对象|参考量|结果覆盖范围
|探头|已知温度与参考端条件|校准点的传感器热电势
|显示仪|模拟电信号|所选模式下的仪表响应
|配套通道|参考温度计|受试探头与读出仪表的综合表现
可用模拟器按{type-k-thermocouple|K 型分度曲线}检查仪表输入，这种接法没有测试到探头。记录模拟器与显示仪各自采用的参考端补偿方式。[3][4]
# comparison|怎样比较完整测量通道？
选用已评估温场均匀性的恒温槽或干体炉。把两支探头的感温区域靠近放在均匀温区内。探头结构不同，感温区域距端部的位置也可能不同。插入深度应满足探头和温源的要求。[2]
@ bath|两个感温区域均位于同一稳定温区。炉体设定值用于控制温源，比较时使用已校准参考温度计的读数及相应修正。[1][2]
按实验室规程等待两个读数稳定，成对记录示值和参考读数，注明参考温度计修正值。选取覆盖实际工作区间的多个温度点重复比较。调整前保留原始结果，调整后的数据另行标记。
# error|示值误差和修正值符号相反
! temperature-error
以下为模拟读数，单位均为 °C。参考温度一列已计入证书给出的适用修正值。
|参考值|仪表示值|误差|修正值
|25.00|25.20|+0.20|−0.20
|100.10|100.80|+0.70|−0.70
|199.90|199.60|−0.30|+0.30
中间点把 100.80 减去 0.70，得到 100.10 °C。如果在最高点也套用这个修正值，误差反而会增大。判断是否符合要求时，还需考虑参考温度计的不确定度、重复性、温场均匀性、漂移及浸没效应。[2][3]若现场安装深度与校准时不同，可对照{thermocouple-measurement-errors#depth|三支旧 K 型探头改变插深后的示值变化}。
# faq|常见问题
? 只测冰点能验证全量程吗？
一个点只能观察该处的偏差，无法说明整个使用区间内的误差变化。
? 除了温度，还需要记录什么？
保留设备编号、设置、参考器溯源信息、插入深度、成对读数和测量不确定度。要作符合性声明时，也应记录判定规则。[2][3]
? 测导通算校准吗？
导通检查只能确认有无导电路径。仅凭{how-to-test-a-thermocouple|故障排查}无法确定温度修正值。`]
},
{
 slug:'thermocouple-wire-color-code',img:13,subject:0,kind:0,refs:['CC','WIRE','IEC3'],tool:'reference-tables',tags:'thermocouple wire color code chart colors colour K J T E N ANSI IEC positive negative polarity red yellow green white blue 热电偶线颜色 正负极 色标 补偿导线',
 alt:['Reels of insulated wire in different colors','不同颜色的绝缘导线卷'],
 title:['Thermocouple wire color codes by type and polarity','热电偶线颜色与正负极对照表'],
 intro:['For Type K, ANSI uses yellow for positive and red for negative. IEC uses green for positive and white for negative. White can also mean the positive wire of an ANSI Type J pair. Identify the color system before assigning polarity.','K 型热电偶按 ANSI 色标为黄正、红负，按 IEC 色标为绿正、白负。白线还可能是 ANSI 的 J 型正极。判断极性前，要先确认采用哪套色标。'],
 body:[`# chart|ANSI and IEC wire colors for K, J, T, E and N
Read each pair in positive then negative order. These are individual conductor insulation colors for the five base-metal types shown. The outer jacket and connector have separate conventions. Color names follow the OMEGA chart, with the ANSI pairs cross-checked against Tempco. [1][2]
@ colors|Two Type K pairs. The signs identify polarity even when the illustration is printed in grayscale. [1]
|Type|ANSI (+ / −)|IEC (+ / −)
|K|Yellow / red|Green / white
|J|White / red|Black / white
|T|Blue / red|Brown / white
|E|Purple / red|Violet / white
|N|Orange / red|Pink / white
All five ANSI examples have a red negative wire. A red wire on its own therefore gives no information about which of these five curves to select. The same limitation applies to white negatives in the IEC column. [1]
# jacket|Why does a yellow pair have a brown jacket?
A North American Type K thermocouple-grade cable can have a brown jacket around yellow and red conductors. The corresponding KX extension cable can have a yellow jacket around that same pair. Specify grade, insulation material and temperature limit separately. The jacket examples refer to the catalog convention shown in the sources. [1][2][3]
# check|Trace a replacement across two color systems
Suppose an ANSI Type K probe meets IEC-marked KX extension wire. After confirming type and grade from both part numbers, match yellow to green for positive and red to white for negative. Verify the terminal signs at both ends and the {thermocouple-extension-wire|extension cable rating}. Check the completed channel against a known temperature. [1][3]
When replacing the plug, check the {thermocouple-connectors|pin format and terminal size} as well as the letter.
# faq|Common questions
? Is red always positive?
For these five ANSI pairs red is negative. Other sensor families and local conventions can differ. [1]
? Can I identify Type K by a green connector?
Green can indicate IEC K or ANSI R/S on the connector chart. Read the molded letter and check the equipment documentation. [1]
? What if the insulation is faded?
Trace the model and wire markings. If the alloy pair is unknown, verify it independently before choosing a {type-k-j-t-thermocouples|controller input type}.`,
`# chart|K、J、T、E、N 型的 ANSI 和 IEC 色标
每组先写正极，再写负极。表中为这五种常用廉金属热电偶的单根芯线绝缘颜色。外护套与插头另有标记规则。颜色依据 OMEGA 图表整理，并用 Tempco 资料核对 ANSI 芯线组合。[1][2]
@ colors|两组 K 型导线。图中标出正负号，黑白打印时也可辨认极性。[1]
|分度号|ANSI（正 / 负）|IEC（正 / 负）
|K|黄 / 红|绿 / 白
|J|白 / 红|黑 / 白
|T|蓝 / 红|棕 / 白
|E|紫 / 红|紫 / 白
|N|橙 / 红|粉 / 白
这五组 ANSI 负极均为红色，所以仅凭一根红线无法确定要选用的分度曲线。IEC 列中的白色负极也有同样的局限。[1]
# jacket|为什么黄色正极外面套着棕色护套？
在北美常见色标中，K 型热电偶级黄、红芯线可配棕色外护套。对应的 KX 延长线也用黄、红芯线，外护套可为黄色。应分别核对导线等级、绝缘材料与温度限值。以上护套颜色仅针对所引目录中的规则。[1][2][3]
# check|新旧导线采用两套色标时如何核对？
假设 ANSI 的 K 型探头要连接 IEC 标记的 KX 延长线。先用两者的型号确认分度号和导线等级，正极黄接绿，负极红接白。核实两端的极性标志和{thermocouple-extension-wire|延长线额定条件}，再用已知温度检查完整通道。[1][3]
更换插头时，除了分度号还要核对{thermocouple-connectors|插针形式和端子尺寸}。
# faq|常见问题
? 红线一定是正极吗？
这五组 ANSI 芯线中红色均为负极。其他传感器或地区可能使用不同色标。[1]
? 看到绿色插头能认定是 K 型吗？
在所引插头图表中，绿色可代表 IEC 的 K 型，也可代表 ANSI 的 R 或 S 型。应读取插头字母并查设备资料。[1]
? 绝缘层褪色了怎么办？
查产品型号和线缆标记。合金组合未知时，先独立确认，再选择{type-k-j-t-thermocouples|仪表输入分度号}。`]
},
{
 slug:'thermocouple-vs-rtd',img:14,subject:0,kind:0,refs:['RT','TI','M'],tool:'reference-tables',tags:'thermocouple vs rtd pt100 resistance temperature detector difference 2 3 4 wire accuracy sensor comparison 热电偶和热电阻区别 铂电阻 二线 三线 四线',
 alt:['Platinum sensing element beside a steel probe','铂感温元件与金属探头'],
 title:['Thermocouple vs. RTD — Type K and Pt100 compared','热电偶和热电阻有什么区别？K 型与 Pt100 对比'],
 intro:['A thermocouple produces a small voltage. An RTD changes its electrical resistance. At 100 °C a standard Pt100 is about 138.51 Ω, while a Type K thermocouple produces 4.096 mV with a 0 °C reference. The two signals require different input circuits.','热电偶输出微小电压，热电阻以电阻变化反映温度。100 °C 时，标准 Pt100 约为 138.51 Ω，参考端为 0 °C 的 K 型热电偶输出 4.096 mV。两者需要不同的输入电路。'],
 body:[`# input|What does the instrument measure?
An RTD is a resistance temperature detector. A typical input drives a known current through the element and measures voltage to infer resistance. A thermocouple input measures a voltage generated by the conductors and accounts for the terminal temperature. [1][2]
@ signals|The two channels can show the same process temperature even though their electrical signals have different units. The Type K example assumes a 0 °C reference. [1][3]
|Question|Pt100 RTD|Type K thermocouple
|Input|Resistance|Low DC voltage
|Main lead effect|Added resistance|Wrong alloys or unintended transitions
|Check in the instrument|Pt100 curve and wire count|Type K and reference compensation
# values|Pt100 resistance and Type K voltage
The Pt100 column uses the IEC 60751 coefficients given by TI. For the nonnegative temperatures here, with T in °C, R in ohms and 100 Ω at 0 °C, use the equation below. The Type K column uses the NIST function at a 0 °C reference. [1][3]
= R = 100 × (1 + 0.0039083 T − 0.0000005775 T²)
|Temperature|Pt100 (Ω)|Type K (mV)
|0 °C|100.00|0.000
|50 °C|119.40|2.023
|100 °C|138.51|4.096
|200 °C|175.86|8.138
At 0 °C, two 0.5 Ω leads in a two-wire Pt100 circuit add 1 Ω. Near zero the slope is about 0.391 Ω/°C, so an uncompensated input could read about 2.6 °C high. A three-wire circuit can compensate under matching assumptions. A four-wire measurement separates current and sense leads. [1]
# choose|Which would you use?
For a narrow control band near room temperature, evaluate a calibrated Pt100 with lead compensation and low self-heating. For a 900 °C process, the standard Pt100 curve shown by TI ends at 850 °C. A {type-k-thermocouple|Type K assembly} rated for the actual atmosphere and duty is a candidate. Verify the limits of every component. [1][2][3]
For a platinum input, check the {pt100-resistance-chart|Pt100 and Pt1000 table} and match the {rtd-wiring|RTD wire count} to the instrument.
# faq|Common questions
? Can both probes connect to a universal input?
Only if it supports both modes. Confirm the terminals, configuration and cable before changing sensors. [1][2]
? Which sensor is faster?
Compare complete probes at the same response threshold, insertion depth, flow and medium. Diameter and {thermocouple-junction-types|tip construction} affect response.
? Does an RTD need cold junction compensation?
No. For a Pt100, evaluate lead resistance and excitation heating. The {cold-junction-compensation|reference junction correction} applies to thermocouples. [1][2]`,
`# input|仪表到底在测什么？
RTD 是电阻温度检测器。典型输入电路向感温元件提供已知电流，测量电压后换算电阻。热电偶输入则测量导体产生的电压，并考虑仪表端子温度。[1][2]
@ signals|两种通道可显示同一过程温度，输入信号的物理量却不同。图中 K 型按 0 °C 参考端计算。[1][3]
|项目|Pt100 热电阻|K 型热电偶
|输入量|电阻|微小直流电压
|引线主要影响|附加电阻|合金不匹配或意外转接
|仪表设置|Pt100 曲线与线制|K 型及参考端补偿
# values|Pt100 电阻与 K 型毫伏值对照
Pt100 一列使用 TI 列出的 IEC 60751 系数。对于下表中的非负温度，T 用 °C 表示，R 用 Ω 表示，0 °C 时电阻为 100 Ω。K 型列采用参考端为 0 °C 的 NIST 分度函数。[1][3]
= R = 100 × (1 + 0.0039083 T − 0.0000005775 T²)
|温度|Pt100 (Ω)|K 型 (mV)
|0 °C|100.00|0.000
|50 °C|119.40|2.023
|100 °C|138.51|4.096
|200 °C|175.86|8.138
在 0 °C 时，二线制 Pt100 的两根引线若各有 0.5 Ω 电阻，就会额外计入 1 Ω。零度附近曲线斜率约为 0.391 Ω/°C，未经补偿的示值可能偏高约 2.6 °C。三线制在引线等条件匹配时可补偿影响，四线制则分开供电线与测量线。[1]
# choose|两种传感器怎样选？
室温附近的小温差控制，可评估带引线补偿、低自热的校准过的 Pt100。对于 900 °C 的工况，TI 所示标准 Pt100 曲线止于 850 °C，可考察符合实际气氛及使用要求的{type-k-thermocouple|K 型探头}。逐项检查所有部件的额定条件。[1][2][3]
铂电阻输入可查{pt100-resistance-chart|Pt100 和 Pt1000 分度表}，再核对仪表支持的{rtd-wiring|接线方式}。
# faq|常见问题
? 通用输入能同时支持两种探头吗？
要看仪表是否支持两种模式。更换时核实端子、设置与线缆。[1][2]
? 哪一种响应更快？
应在相同响应比例、插入深度、流速和介质下比较成品探头。直径与{thermocouple-junction-types|端部结构}都会影响响应。
? 热电阻需要冷端补偿吗？
不需要。Pt100 主要考虑引线电阻与激励自热，{cold-junction-compensation|冷端补偿}用于热电偶。[1][2]`]
},
{
 slug:'cartridge-heater-watt-density',modified:'2026-12-17',img:15,subject:1,kind:1,refs:['FIT','MET','CA'],tool:'calculators#cartridge-density',tags:'cartridge heater watt density calculator formula watts per square inch cold length area load W/cm² W/in² 单头加热管功率密度 表面负荷 发热面积 电热棒',
 alt:['Three cartridge heaters with insulated leads','三支带绝缘引线的单头加热棒'],
 title:['How to calculate cartridge heater watt density','单头加热棒表面功率密度怎么算？'],
 intro:['Divide the power of one cartridge heater by the cylindrical surface area of its heated section. A 200 W heater with a 9.93 mm diameter and 84.1 mm of heated length has an average watt density of 7.62 W/cm², or 49.18 W/in².','单支加热棒的功率除以发热段圆柱侧面积，即为平均表面功率密度。功率 200 W、直径 9.93 mm、发热长度 84.1 mm 时，结果为 7.62 W/cm²，即 49.18 W/in²。'],
 body:[`# area|Which length belongs in the formula?
Measure along the metal body. Exclude projecting leads and subtract each unheated section once. If the drawing already states the heated length, use that as the length input and set both cold lengths to zero. [1]
@ length|One termination example from the Tempco metric series. The unheated lengths depend on construction. Their relative positions are shown along a 100 mm body. [1]
! cartridge-density
# formula|Calculate the active surface in two steps
For a cylindrical sheath, use the lateral area. A diameter D and heated length L in millimeters give an area in square millimeters. Divide by 100 to convert to square centimeters. [1]
= Area (cm²) = π × D × L ÷ 100
= Watt density (W/cm²) = 100 × W ÷ (π × D × L)
Take the catalog example with 9.5 mm and 6.4 mm unheated ends. Use 9.93 mm as a representative body diameter from the nominal 10 mm series and assume 200 W. The active length is 100 − 9.5 − 6.4 = 84.1 mm. [1][2]
|Length used|Area|W/cm²
|100 mm body|31.20 cm²|6.41
|84.1 mm heated|26.24 cm²|7.62
Using the full body understates the true average by 15.9%. A second common error is using total bank power with the area of one heater. Four identical 200 W units together have four times the active area.
# limits|How much watt density is allowable?
Start with the application chart for the exact heater series. In a metal block, compare the calculated load with the curve for the {cartridge-heater-mounting|largest bore clearance} and operating temperature. Bore finish, sensor position and block material all affect the comparison. [1][3]
# faq|Common questions
? How do I convert W/cm² to W/in²?
Multiply by 6.4516 because one square inch equals 6.4516 square centimeters. Use the unrounded value before converting.
? What if the power varies along the sheath?
Calculate each zone using its own power and active length. The whole-body average can hide a heavily loaded zone.
? Can I use a tubular heater calculator?
For a round active cylinder the same {tubular-heater-watt-density|surface area equation} works. Use the correct heated length and the application limits for your heater. [1]`,
`# area|公式应该用哪段长度？
沿金属管身测量，不计外伸引线，两端冷段各扣一次。图纸若已给出有效发热长度，可直接填入长度栏，两端冷段都填零。[1]
@ length|以 Tempco 公制系列的一种引出结构为例。图中按 100 mm 管身标示两端冷段位置，实际长度取决于结构。[1]
! cartridge-density
# formula|分两步计算有效发热面积和负荷
圆柱护套按侧面积计算。直径 D 和发热长度 L 均用毫米时，得到的面积单位是平方毫米，除以 100 可换算成平方厘米。[1]
= 面积 (cm²) = π × D × L ÷ 100
= 表面功率密度 (W/cm²) = 100 × 功率 ÷ (π × D × L)
目录示例给出两端冷段分别为 9.5 mm 和 6.4 mm。取标称 10 mm 系列的代表直径 9.93 mm，假设功率为 200 W。有效长度为 100 − 9.5 − 6.4 = 84.1 mm。[1][2]
|所用长度|面积|W/cm²
|管身 100 mm|31.20 cm²|6.41
|发热段 84.1 mm|26.24 cm²|7.62
采用管身全长会低估实际平均负荷 15.9%。另一种常见错误是拿整组功率除以单支面积。四支相同的 200 W 加热棒，合计发热面积也应为单支的四倍。
# limits|怎样确定允许的表面功率密度？
先查对应系列的应用曲线。用于金属块时，按{cartridge-heater-mounting|最大孔棒配合间隙}及工作温度找到曲线，再与计算值比较。孔壁光洁度、测温位置与块体材料都会影响判断。[1][3]
# faq|常见问题
? W/cm² 怎样换算为 W/in²？
一平方英寸等于 6.4516 平方厘米，所以乘以 6.4516。换算时应使用未舍入的原始值。
? 沿长度方向的功率分布不均怎么办？
按各区功率和该区发热长度分别计算。整体平均值可能掩盖局部高负荷。
? 管状加热器的计算器能用吗？
若发热段为圆柱形，可用相同的{tubular-heater-watt-density|侧面积公式}。要输入实际发热长度，允许值按对应产品与工况确认。[1]`]
},
{
 slug:'how-to-test-a-thermocouple',img:16,subject:0,kind:2,refs:['DIAG','TI','M'],tool:'calculators#thermocouple-output',tags:'how to test a thermocouple with multimeter testing check continuity troubleshooting type k voltage polarity short circuit 热电偶怎么测 万用表 短路 断路 排查 反接',
 alt:['Disconnected multimeter probes next to a sensor cable','传感器线缆旁两支未连接的万用表表笔'],
 title:['How to test a thermocouple with a multimeter','怎样用万用表检查热电偶？'],
 intro:['For a disconnected industrial thermocouple, check continuity first. Then compare the raw DC millivolts with the value expected for the thermocouple type, tip temperature and meter terminal temperature. A Type K tip at 100 °C with terminals at 25 °C should produce about 3.096 mV.','对已断开连接的工业热电偶，先检查导通，再根据分度号、测量端温度与仪表端子温度，对比预期和实测直流毫伏值。K 型测量端 100 °C、仪表端子 25 °C 时，理想输出约为 3.096 mV。'],
 body:[`# continuity|What does a continuity test establish?
This check applies to a loose passive industrial probe on a bench. Leave installed process controls, fuel appliances and safety interlocks to qualified service personnel. Never use resistance mode on an energized circuit.
With the probe cool and disconnected, measure resistance across the two leads. An open reading can indicate a break or a poor connection. A finite reading proves only that a path exists. A short between the conductors can pass this check while moving the effective sensing point. Wire length and gauge affect resistance, so there is no universal pass value. [1]
# voltage|What millivolt reading should I see?
Select DC millivolts on a suitable meter. Confirm {thermocouple-wire-color-code|lead polarity} and keep both copper transitions at one measured temperature. Place the sensing end in a stable, compatible temperature source with an independent reference. Compare the settled reading with the predicted raw voltage. [2][3]
! thermocouple-output
@ test|Illustrative K probe readings with the meter connections at 25 °C. A negative voltage is expected when the tip is colder than the terminals. [3]
For a 100 °C tip, subtract the 25 °C reference value from the 0 °C-based table value. The calculation gives 4.096 − 1.000 ≈ 3.096 mV. A meter in thermocouple temperature mode may already apply {cold-junction-compensation|cold junction compensation}. [2][3]
# symptoms|How to interpret a surprising result
|Observation|Possible reason|Next check
|Near zero|Both ends at similar temperatures|Compare at a second known temperature
|Sign opposite to prediction|Reversed polarity|Trace the marked positive leg
|Voltage changes at the cable|Intermittent contact or unintended junction|Inspect connectors and compare sections
|Raw mV agrees but display differs|Wrong curve or compensation|Review the input type and terminal sensor
Compare {thermocouple-failure-symptoms|fault patterns} at two temperatures before replacing a probe. A stable voltage at one temperature cannot establish full-range accuracy. [1][2]
# faq|Common questions
? Should a room-temperature probe give zero?
Approximately, if the probe and the meter connections are at the same temperature. [3]
? What if my meter resolves only 0.1 mV?
Near 100 °C, Type K changes by about 0.041 mV per degree. A 0.1 mV display step spans roughly 2.4 °C before instrument uncertainty. [3]
? When is a reference thermometer needed?
Use a reference whenever you need to quantify temperature error. See {thermocouple-calibration|comparison calibration}.`,
`# continuity|导通检查能说明什么？
以下检查仅用于台架上已拆离的无源工业探头。在役过程控制、燃气器具及安全联锁应交由合格人员处理。严禁用电阻档测量带电回路。
待探头冷却并断开连接，测量两根线之间的电阻。开路读数可能源于断线或接触不良。测得有限电阻只说明有导电路径。若中途两芯短接，仍可能导通，但有效测量位置已经改变。线长和线径也会影响阻值，因此没有通用的合格电阻值。[1]
# voltage|直流毫伏档应该读到多少？
选用合适的仪表，切换到直流毫伏档。核对{thermocouple-wire-color-code|引线极性}，使两处转接到铜导体的位置等温并测得其温度。把感温端放在稳定、相容的温源中，用独立参考温度计测温。待读数稳定后与预期原始电压比较。[2][3]
! thermocouple-output
@ test|仪表接线处为 25 °C 时的 K 型探头算例。测量端比端子冷时，出现负电压符合预期。[3]
测量端为 100 °C 时，从以 0 °C 为基准的分度表值中减去 25 °C 对应值，得到 4.096 − 1.000 ≈ 3.096 mV。万用表若在热电偶测温模式，可能已自动完成{cold-junction-compensation|冷端补偿}。[2][3]
# symptoms|读数异常时先检查什么？
|现象|可能原因|下一步
|接近零|两端温度相近|换一个已知温度点比较
|符号与预期相反|极性接反|沿线核实正极
|线缆处读数变化|接触不良或形成意外接点|检查接头并分段比较
|毫伏值吻合但温度有偏差|曲线或补偿设置异常|检查分度号及端子测温
更换探头前，可在两个温度点对照{thermocouple-failure-symptoms|热电偶故障表现}。单个温度点电压稳定，无法证明全温区精度。[1][2]
# faq|常见问题
? 探头在室温下应该显示零吗？
若探头与仪表接线处温度相同，原始电压应接近零。[3]
? 万用表只能分辨 0.1 mV，够用吗？
在 100 °C 附近，K 型每摄氏度约变化 0.041 mV。显示变化一格约对应 2.4 °C，还未计仪表不确定度。[3]
? 何时需要参考温度计？
要定量判断温度误差时，需要引入参考温度计。详见{thermocouple-calibration|比较校准方法}。`]
},
{
 slug:'heating-element-resistance',modified:'2026-12-17',img:17,subject:1,kind:1,refs:['CR','E'],tool:'calculators#element-resistance',tags:'heating element resistance calculator ohms heater voltage wattage amps ohm law 120v 240v 208v current heating coil resistance 电热管电阻 加热管电阻计算器 电压 功率 电流',
 alt:['Coiled resistance wire on a ceramic support','陶瓷支架上的螺旋电阻丝'],
 title:['Heating element resistance formula and examples','电加热管电阻与额定电流计算实例'],
 intro:['For one resistive heating element, divide rated voltage squared by rated power. A 240 V, 3,000 W element has an effective resistance of 19.2 Ω at its rated operating point and draws 12.5 A. At 208 V the same resistance would dissipate about 2,253 W.','对单支电阻式加热元件，额定电压的平方除以额定功率，即为额定工况下的等效电阻。240 V、3,000 W 元件对应 19.2 Ω 和 12.5 A。假设电阻不变，208 V 时功率约为 2,253 W。'],
 body:[`# calculator|How many ohms should the element have?
Use the voltage across the individual {heating-element|heating element} and its own wattage. For sinusoidal AC use RMS voltage. This calculation assumes a plain resistive load at full power. It does not model a controller’s duty cycle. [1]
! element-resistance
# formula|From rated watts to resistance
Combining V = IR and P = VI gives the resistance R in ohms and current I in amperes. The two nameplate values must describe the same circuit. [1]
= R = V² ÷ P = 240² ÷ 3,000 = 19.2 Ω
= I = P ÷ V = 3,000 ÷ 240 = 12.5 A
|Rating|Resistance|Current
|120 V, 1,500 W|9.60 Ω|12.50 A
|230 V, 2,000 W|26.45 Ω|8.70 A
|240 V, 3,000 W|19.20 Ω|12.50 A
The first and third rows draw the same current at their own rated voltages, yet their resistances differ by a factor of two. Current alone cannot identify the element.
# voltage|Why does a 240 V element make less heat at 208 V?
With resistance held constant, power changes with the square of voltage. At 208 V the power fraction is (208 ÷ 240)² = 0.7511. A 13.3% voltage reduction cuts power by about 24.9%. These are calculated comparisons, not operating recommendations. [2]
@ power|Three calculated outputs for a constant 19.2 Ω load. The ratio also changes the {tubular-heater-watt-density|surface watt density} if the heated area stays fixed. [2]
For low-voltage loads the {dc-cartridge-heater|lead voltage drop} can also reduce power.
For a fixed energy target and negligible losses, the heat-up time increases by a factor of 3,000 ÷ 2,253.3 ≈ 1.33. A 30 minute batch would take roughly 40 minutes. Recheck {immersion-heater-sizing|tank losses and holding power} if the lower power approaches the heat loss rate.
# faq|Common questions
? Should my cold resistance match this number exactly?
The result describes the rated operating point. Compare a {how-to-test-a-heating-element|cold measurement} with the manufacturer’s stated cold resistance and tolerance at the specified temperature. Never measure resistance on an energized circuit.
? Can I use the total power of a three-phase heater?
An individual branch requires its own voltage and power. Obtain the connection diagram and branch ratings before calculating. [1]
? What about a self-regulating heater?
The constant-resistance prediction is unsuitable when resistance changes substantially with temperature. Use the manufacturer’s performance curves.`,
`# calculator|一支加热管的电阻应该是多少？
使用单支{heating-element|加热元件}两端的电压与该支功率。正弦交流采用电压有效值。计算假设纯电阻负载全功率运行，未模拟控制器占空比。[1]
! element-resistance
# formula|怎样从铭牌功率算出电阻？
联立 V = IR 和 P = VI，得到电阻 R 和电流 I，单位分别为欧姆和安培。两项铭牌参数必须对应同一回路。[1]
= R = V² ÷ P = 240² ÷ 3,000 = 19.2 Ω
= I = P ÷ V = 3,000 ÷ 240 = 12.5 A
|额定参数|电阻|电流
|120 V，1,500 W|9.60 Ω|12.50 A
|230 V，2,000 W|26.45 Ω|8.70 A
|240 V，3,000 W|19.20 Ω|12.50 A
第一行和第三行在各自额定电压下的电流相同，电阻却相差一倍。只看电流无法判断元件规格。
# voltage|240 V 元件在 208 V 下为什么发热减少？
电阻固定时，功率随电压的平方变化。208 V 下的功率比例为 (208 ÷ 240)² = 0.7511。电压下降 13.3%，功率约减少 24.9%。这些数值仅做计算对比，实际使用条件请按产品额定值确认。[2]
@ power|19.2 Ω 恒定电阻在三种电压下的计算功率。发热面积不变时，{tubular-heater-watt-density|表面功率密度}也按相同比例变化。[2]
低压负载还要考虑{dc-cartridge-heater|线路压降}造成的功率下降。
若目标能量固定且散热可忽略，加热时间将变为原来的 3,000 ÷ 2,253.3 ≈ 1.33 倍。原先 30 分钟的加热过程约需 40 分钟。若降低后的功率接近散热功率，应重新核算{immersion-heater-sizing|水箱散热和维持功率}。
# faq|常见问题
? 冷态实测阻值应该与计算值完全相同吗？
计算对应额定工作点。{how-to-test-a-heating-element|冷态测量}应与厂家在指定温度下给出的冷态阻值及公差比较。严禁带电测电阻。
? 三相加热器可以直接用总功率吗？
计算单个支路要使用该支路电压及功率，先确认接线图与各支路额定参数。[1]
? 自调温元件能用这个公式预测功率吗？
若电阻随温度大幅变化，恒阻模型不能可靠预测功率，应使用制造商提供的性能曲线。`]
},
...sensorArticles,
...processArticles,
...heaterArticles,
...thermistorArticles,
...rtdGuides,
...controlGuides,
...thermocoupleGuides,
...selectionGuides,
...heaterSelection,
...applications,
...elementGuides,
...furnaceGuides,
...industrialGuides,driftGuide,lifeGuide,errorGuide,sheathGuide,responseGuide,noiseGuide,accuracyGuide,tubeGuide,txGuide,mxGuide,tpGuide
]
