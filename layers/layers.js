var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_gadm41_IDN_3_1 = new ol.format.GeoJSON();
var features_gadm41_IDN_3_1 = format_gadm41_IDN_3_1.readFeatures(json_gadm41_IDN_3_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gadm41_IDN_3_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gadm41_IDN_3_1.addFeatures(features_gadm41_IDN_3_1);
var lyr_gadm41_IDN_3_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gadm41_IDN_3_1, 
                style: style_gadm41_IDN_3_1,
                popuplayertitle: 'gadm41_IDN_3',
                interactive: false,
                title: '<img src="styles/legend/gadm41_IDN_3_1.png" /> gadm41_IDN_3'
            });
var format_InformasiWisata_2 = new ol.format.GeoJSON();
var features_InformasiWisata_2 = format_InformasiWisata_2.readFeatures(json_InformasiWisata_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InformasiWisata_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InformasiWisata_2.addFeatures(features_InformasiWisata_2);
var lyr_InformasiWisata_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InformasiWisata_2, 
                style: style_InformasiWisata_2,
                popuplayertitle: 'Informasi Wisata',
                interactive: true,
                title: '<img src="styles/legend/InformasiWisata_2.png" /> Informasi Wisata'
            });
var format_InformasiWisata_3 = new ol.format.GeoJSON();
var features_InformasiWisata_3 = format_InformasiWisata_3.readFeatures(json_InformasiWisata_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InformasiWisata_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InformasiWisata_3.addFeatures(features_InformasiWisata_3);
var lyr_InformasiWisata_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InformasiWisata_3, 
                style: style_InformasiWisata_3,
                popuplayertitle: 'Informasi Wisata',
                interactive: true,
                title: '<img src="styles/legend/InformasiWisata_3.png" /> Informasi Wisata'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_gadm41_IDN_3_1.setVisible(true);lyr_InformasiWisata_2.setVisible(true);lyr_InformasiWisata_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_gadm41_IDN_3_1,lyr_InformasiWisata_2,lyr_InformasiWisata_3];
lyr_gadm41_IDN_3_1.set('fieldAliases', {'COUNTRY': 'COUNTRY', 'NAME_1': 'NAME_1', 'NAME_2': 'NAME_2', 'NAME_3': 'NAME_3', });
lyr_InformasiWisata_2.set('fieldAliases', {'Nama_Wisata': 'Nama_Wisata', 'Jenis_Wisata': 'Jenis_Wisata', 'Jam_Buka': 'Jam_Buka', 'Tiket': 'Tiket', 'X': 'X', 'Y': 'Y', });
lyr_InformasiWisata_3.set('fieldAliases', {'fid': 'fid', 'Nama_Wisata': 'Nama_Wisata', 'Jenis_Wisata': 'Jenis_Wisata', 'Jam_Buka': 'Jam_Buka', 'Tiket': 'Tiket', 'X': 'X', 'Y': 'Y', 'Gambar': 'Gambar', });
lyr_gadm41_IDN_3_1.set('fieldImages', {'COUNTRY': 'TextEdit', 'NAME_1': 'TextEdit', 'NAME_2': 'TextEdit', 'NAME_3': 'TextEdit', });
lyr_InformasiWisata_2.set('fieldImages', {'Nama_Wisata': '', 'Jenis_Wisata': '', 'Jam_Buka': '', 'Tiket': '', 'X': '', 'Y': '', });
lyr_InformasiWisata_3.set('fieldImages', {'fid': 'TextEdit', 'Nama_Wisata': 'TextEdit', 'Jenis_Wisata': 'TextEdit', 'Jam_Buka': 'TextEdit', 'Tiket': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Gambar': 'ExternalResource', });
lyr_gadm41_IDN_3_1.set('fieldLabels', {'COUNTRY': 'no label', 'NAME_1': 'no label', 'NAME_2': 'no label', 'NAME_3': 'no label', });
lyr_InformasiWisata_2.set('fieldLabels', {'Nama_Wisata': 'no label', 'Jenis_Wisata': 'no label', 'Jam_Buka': 'no label', 'Tiket': 'no label', 'X': 'no label', 'Y': 'no label', });
lyr_InformasiWisata_3.set('fieldLabels', {'fid': 'hidden field', 'Nama_Wisata': 'header label - always visible', 'Jenis_Wisata': 'header label - always visible', 'Jam_Buka': 'header label - always visible', 'Tiket': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', 'Gambar': 'no label', });
lyr_InformasiWisata_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});