var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Subsolo_1 = new ol.format.GeoJSON();
var features_Subsolo_1 = format_Subsolo_1.readFeatures(json_Subsolo_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Subsolo_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Subsolo_1.addFeatures(features_Subsolo_1);
var lyr_Subsolo_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Subsolo_1, 
                style: style_Subsolo_1,
                popuplayertitle: 'Subsolo',
                interactive: true,
    title: 'Subsolo<br />\
    <img src="styles/legend/Subsolo_1_0.png" /> Acadêmico<br />\
    <img src="styles/legend/Subsolo_1_1.png" /> Administrativo<br />\
    <img src="styles/legend/Subsolo_1_2.png" /> Atend. Individualizado<br />\
    <img src="styles/legend/Subsolo_1_3.png" /> Auditório<br />\
    <img src="styles/legend/Subsolo_1_4.png" /> Biblioteca<br />\
    <img src="styles/legend/Subsolo_1_5.png" /> Circulação<br />\
    <img src="styles/legend/Subsolo_1_6.png" /> Convivência<br />\
    <img src="styles/legend/Subsolo_1_7.png" /> Copa – Cozinha – Cantina<br />\
    <img src="styles/legend/Subsolo_1_8.png" /> Depósito<br />\
    <img src="styles/legend/Subsolo_1_9.png" /> Dormitório<br />\
    <img src="styles/legend/Subsolo_1_10.png" /> Esporte<br />\
    <img src="styles/legend/Subsolo_1_11.png" /> Extensão<br />\
    <img src="styles/legend/Subsolo_1_12.png" /> Lab. de Informática<br />\
    <img src="styles/legend/Subsolo_1_13.png" /> Laboratório – Ensino<br />\
    <img src="styles/legend/Subsolo_1_14.png" /> Laboratório – Pesquisa<br />\
    <img src="styles/legend/Subsolo_1_15.png" /> Laboratório – Prática<br />\
    <img src="styles/legend/Subsolo_1_16.png" /> Monitoria<br />\
    <img src="styles/legend/Subsolo_1_17.png" /> Restaurante<br />\
    <img src="styles/legend/Subsolo_1_18.png" /> Reunião<br />\
    <img src="styles/legend/Subsolo_1_19.png" /> Sala de aula<br />\
    <img src="styles/legend/Subsolo_1_20.png" /> Sala de aula (Pós)<br />\
    <img src="styles/legend/Subsolo_1_21.png" /> Sala de estudo<br />\
    <img src="styles/legend/Subsolo_1_22.png" /> Sala de Professores<br />\
    <img src="styles/legend/Subsolo_1_23.png" /> Sala Técnica<br />\
    <img src="styles/legend/Subsolo_1_24.png" /> Sanitários<br />\
    <img src="styles/legend/Subsolo_1_25.png" /> Saúde<br />\
    <img src="styles/legend/Subsolo_1_26.png" /> <br />' });
var format_Prdios_2 = new ol.format.GeoJSON();
var features_Prdios_2 = format_Prdios_2.readFeatures(json_Prdios_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Prdios_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Prdios_2.addFeatures(features_Prdios_2);
var lyr_Prdios_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Prdios_2, 
                style: style_Prdios_2,
                popuplayertitle: 'Prédios',
                interactive: true,
                title: '<img src="styles/legend/Prdios_2.png" /> Prédios'
            });
var format_terreno_3 = new ol.format.GeoJSON();
var features_terreno_3 = format_terreno_3.readFeatures(json_terreno_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_terreno_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_terreno_3.addFeatures(features_terreno_3);
var lyr_terreno_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_terreno_3, 
                style: style_terreno_3,
                popuplayertitle: 'terreno',
                interactive: true,
                title: '<img src="styles/legend/terreno_3.png" /> terreno'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Subsolo_1.setVisible(true);lyr_Prdios_2.setVisible(true);lyr_terreno_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Subsolo_1,lyr_Prdios_2,lyr_terreno_3];
lyr_Subsolo_1.set('fieldAliases', {'FID': 'FID', 'ID': 'ID', 'almada-subsolo_SALA': 'SALA', 'almada-subsolo_DESCRICAO': 'DESCRICAO', 'almada-subsolo_AREA': 'AREA', 'almada-subsolo_CAPACIDADE': 'CAPACIDADE', 'almada-subsolo_USO': 'USO', 'almada-subsolo_SETOR': 'SETOR', 'almada-subsolo_RESPONSAVEL': 'RESPONSAVEL', });
lyr_Prdios_2.set('fieldAliases', {'ID': 'ID', 'nome': 'Prédio', 'url': 'Mais info', });
lyr_terreno_3.set('fieldAliases', {'ID': 'ID', 'Nome': 'Nome', 'Area': 'Area', 'Perimetro': 'Perimetro', });
lyr_Subsolo_1.set('fieldImages', {'FID': 'TextEdit', 'ID': 'TextEdit', 'almada-subsolo_SALA': 'Range', 'almada-subsolo_DESCRICAO': 'TextEdit', 'almada-subsolo_AREA': 'TextEdit', 'almada-subsolo_CAPACIDADE': 'TextEdit', 'almada-subsolo_USO': 'TextEdit', 'almada-subsolo_SETOR': 'TextEdit', 'almada-subsolo_RESPONSAVEL': 'TextEdit', });
lyr_Prdios_2.set('fieldImages', {'ID': 'TextEdit', 'nome': 'TextEdit', 'url': 'TextEdit', });
lyr_terreno_3.set('fieldImages', {'ID': 'TextEdit', 'Nome': 'TextEdit', 'Area': 'TextEdit', 'Perimetro': 'TextEdit', });
lyr_Subsolo_1.set('fieldLabels', {'FID': 'inline label - visible with data', 'ID': 'inline label - visible with data', 'almada-subsolo_SALA': 'inline label - visible with data', 'almada-subsolo_DESCRICAO': 'inline label - visible with data', 'almada-subsolo_AREA': 'inline label - visible with data', 'almada-subsolo_CAPACIDADE': 'inline label - visible with data', 'almada-subsolo_USO': 'inline label - visible with data', 'almada-subsolo_SETOR': 'inline label - visible with data', 'almada-subsolo_RESPONSAVEL': 'inline label - visible with data', });
lyr_Prdios_2.set('fieldLabels', {'ID': 'inline label - visible with data', 'nome': 'inline label - visible with data', 'url': 'inline label - visible with data', });
lyr_terreno_3.set('fieldLabels', {'ID': 'hidden field', 'Nome': 'inline label - visible with data', 'Area': 'inline label - visible with data', 'Perimetro': 'inline label - visible with data', });
lyr_terreno_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});