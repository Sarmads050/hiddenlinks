// [group title, id, [[name, what it shows, url]]]
const SECTIONS = [
["Money and projects","money",[
["Balochistan development projects","Every government project, its budget and money spent (2026-27)","https://psdp.pnd.balochistan.gov.pk/"],
["Pakistan Stock Exchange data","Share prices, market index and company news","https://dps.psx.com.pk/"],
["Pakistan Economy Dashboard","Finance Ministry. The top summary numbers did not load in our test","https://economy.finance.gov.pk/"]]],
["Census, economy and trade","census",[
["Census 2023 dashboard","Population and homes, down to village level","https://census23.pbos.gov.pk/"],
["Census 2023 on a map","Explore census and survey numbers on a map","https://psi.pbos.gov.pk/"],
["Economic places map (Census 2023)","Shops and businesses by area","https://economic.data.gov.pk/"],
["Trade: imports and exports","What Pakistan buys and sells, from 2003","https://trade.data.gov.pk/Home/Index"],
["GDP (size of the economy)","Growth by farming, industry and services","https://na.data.gov.pk/"],
["Tax collection","Yearly tax collected by FBR","https://na.data.gov.pk/Tax"],
["Crops","Farm production numbers over the years","https://na.data.gov.pk/Crops/Home"],
["Village (mouza) census","Crops, water and facilities in villages","https://mc2020.pbos.gov.pk/"]]],
["Crime","crime",[
["Crime statistics","Reported crimes by year and province","https://social.data.gov.pk/"]]],
["Education","education",[
["Household survey: home page","Education, health and housing numbers. Press Skip if a form appears","https://pslm-sdgs.data.gov.pk/"],
["Household survey: education","Compare provinces on education","https://pslm-sdgs.data.gov.pk/education/index"],
["Balochistan school numbers","Schools and students","https://sed.gob.pk/data-reports.html"],
["Balochistan school analysis","Detailed charts from the 2026-27 school census","https://sed.gob.pk/analytics.html"],
["Balochistan flood and schools (2022)","Flood damage check of schools","https://emis.gob.pk/NeedAssessment/NeedAssessmentDashBoard.aspx"]]],
["Health, homes and statistics","statistics",[
["Household survey: health","Compare provinces on health","https://pslm-sdgs.data.gov.pk/health/index"],
["Household survey: housing","Water, toilets and homes","https://pslm-sdgs.data.gov.pk/housing/index"],
["Household survey: income and spending","Money earned and spent by families","https://pslm-sdgs.data.gov.pk/hies/index"],
["KP data portal","Khyber Pakhtunkhwa numbers on many topics since 1996","https://kpbos.gov.pk/"]]],
["Water, floods and weather","water",[
["Dam water levels","Tarbela and Mangla dams","https://ffd.pmd.gov.pk/dams"],
["Live river flows","How much water is in the rivers","https://ffd.pmd.gov.pk/river-state"],
["3D river map","Dams, barrages and water flow","https://ffd.pmd.gov.pk/river-state-3d"],
["Flood dashboard","Satellite and radar pictures","https://ffd.pmd.gov.pk/flood-dashboard"],
["Flood watch","Rain and river level readings","https://ffd.pmd.gov.pk/data/flood-watch"],
["KP rivers","Swat and Kabul rivers","https://ffd.pmd.gov.pk/kpk/river-state"],
["Tarbela and Mangla forecast","How much water is expected","https://ffd.pmd.gov.pk/maf-forecast"]]],
["Land records (Sindh, old data)","land",[
["Karachi registry numbers","Last updated 2021","https://sindhzameen.gos.pk/asrkhi/khi_dashboard.aspx"],
["Larkana registry numbers","Last updated 2020","https://sindhzameen.gos.pk/asrkhi/lrk_dashboard.aspx"],
["Mirpurkhas registry numbers","Last updated 2020","https://sindhzameen.gos.pk/asrkhi/mpk_dashboard.aspx"],
["Shaheed Benazirabad registry numbers","Last updated 2020","https://sindhzameen.gos.pk/asrkhi/sba_dashboard.aspx"],
["Sukkur registry numbers","Last updated 2019","https://sindhzameen.gos.pk/asrkhi/sukkur_dashboard.aspx"],
["Karachi court case numbers","Property cases. Last updated 2021","https://sindhzameen.gos.pk/demo_Registries/RegistryDashboard_l.aspx"]]],
["Not tested","not-tested",[
["Punjab air quality","Works only inside Pakistan","https://aqi.punjab.gov.pk/"],
["Punjab schools","School numbers by district","https://sis.punjab.gov.pk/dashboard"],
["Punjab vaccination","Vaccine data","https://openpunjab.pesrp.edu.pk/"],
["Food security","Wheat, sugar, pulses and vegetables","https://pfsis.fsp.gov.pk/dashboards/"],
["Government bill tracking","Accountant General dashboards","https://fabs.gov.pk/GOP.html"],
["Sindh disaster dashboard","Sindh disaster management","https://dmis-pdma.gos.pk/"],
["Sindh health dashboard","Health department data","https://shis.sindhealth.pk/"],
["Hyderabad registry numbers","Sindh land records","https://sindhzameen.gos.pk/asrkhi/hyd_dashboard.aspx"],
["Electricity load management","Power supply by company","https://www.pitc.com.pk/index.php/load-management-dashboard"],
["KP open data","Khyber Pakhtunkhwa datasets","https://opendata.kp.gov.pk/"],
["State Bank EasyData","Money sent home, prices and more","https://easydata.sbp.org.pk"],
["State Bank Data Matrix","Find official economic data","https://datamatrix.sbp.org.pk/"],
["PMD live rain radar","Islamabad and Karachi radar. The site checks that you are a person","https://radar.weather.gov.pk/"],
["Flood office rain radar","Rain radar pictures","https://ffd.pmd.gov.pk/radar"],
["Earthquake centre","National seismic monitoring","https://seismic.pmd.gov.pk/"],
["Crop market prices (Punjab)","Daily mandi rates","https://www.amis.pk/"],
["Workers going abroad","Overseas employment numbers","https://beoe.gov.pk/"]]]
];
