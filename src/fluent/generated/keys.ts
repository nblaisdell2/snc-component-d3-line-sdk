import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'attr-animate': {
                        table: 'sys_ux_lib_component_attr'
                        id: '2e53a29f364a486fa87fca40e2a19f7f'
                    }
                    'attr-animationDuration': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'ebcbf5d04d304fb3be4cc5c33e63e7d0'
                    }
                    'attr-animationEasing': {
                        table: 'sys_ux_lib_component_attr'
                        id: '686bba37571240c394198638fbca583d'
                    }
                    'attr-animationStagger': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'e4a34bfe1bea4153b9ad3360c36b0b8b'
                    }
                    'attr-areaFill': {
                        table: 'sys_ux_lib_component_attr'
                        id: '3e4bb5d10c71442e87eed914f46af76c'
                    }
                    'attr-areaFillStyle': {
                        table: 'sys_ux_lib_component_attr'
                        id: '988571f6de434ad593c445c285ff6133'
                    }
                    'attr-areaOpacity': {
                        table: 'sys_ux_lib_component_attr'
                        id: '9474fc4b01df4fee90064610053a0f6f'
                    }
                    'attr-axisColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'bc30b138e44747e69065fd589e2b688a'
                    }
                    'attr-axisFontFamily': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'e2c48b6eff10464c8c7bc50bb8cf65b2'
                    }
                    'attr-axisFontSize': {
                        table: 'sys_ux_lib_component_attr'
                        id: '1bc569108b5b4fe4a0ac0a7ab636cd1d'
                    }
                    'attr-axisTextColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'bbfba4f265f340408b1b8b7b840753bd'
                    }
                    'attr-backgroundColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: '4e5d25d2462a4591a80a135c3fd9a938'
                    }
                    'attr-blurAmountPx': {
                        table: 'sys_ux_lib_component_attr'
                        id: '20c16629d9cd4622b143ab92200ffd78'
                    }
                    'attr-borderColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'e76f9c8a3bcc4de390a255daf9b2e835'
                    }
                    'attr-borderRadius': {
                        table: 'sys_ux_lib_component_attr'
                        id: '4cd909a8dd7e4b1688e969d6a2a76fcb'
                    }
                    'attr-borderWidth': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'a7cbada13d094618aa2580b54ef5524b'
                    }
                    'attr-chartFontFamily': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'd4e10b8f21ba478abd57595f74d304bf'
                    }
                    'attr-chartTitle': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'dedc5f7bb8f24fdc9b54a7c0f661dcfa'
                    }
                    'attr-clampOverflowIndicator': {
                        table: 'sys_ux_lib_component_attr'
                        id: '60f39405a98046139f28bf45fe2897d3'
                    }
                    'attr-colorScheme': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'b07aa71f1a9342999c29fb95b0e467ac'
                    }
                    'attr-componentPadding': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'c836dcd60d40400092065fb7c2efd1db'
                    }
                    'attr-componentWidth': {
                        table: 'sys_ux_lib_component_attr'
                        id: '8ddd590f107b44e6976a39b2937633f2'
                    }
                    'attr-connectNulls': {
                        table: 'sys_ux_lib_component_attr'
                        id: '279117ba12624f8a9ce48f0c56809740'
                    }
                    'attr-curveType': {
                        table: 'sys_ux_lib_component_attr'
                        id: '79e7c6d6bd5346b8b2376faabf032208'
                    }
                    'attr-customColorPalette': {
                        table: 'sys_ux_lib_component_attr'
                        id: '544a1f0a86f946cfbfd4e184569de146'
                    }
                    'attr-dataLabelColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'f5eab63a7dab4a73a69186d876dce558'
                    }
                    'attr-dataLabelFontSize': {
                        table: 'sys_ux_lib_component_attr'
                        id: '0ddd954fffb043ceb6cd7812bb6d13c6'
                    }
                    'attr-dataLabelFormat': {
                        table: 'sys_ux_lib_component_attr'
                        id: '6bd9da83cba1435fb77394cdf7de5214'
                    }
                    'attr-dateFormat': {
                        table: 'sys_ux_lib_component_attr'
                        id: '46635b45333043ffa8cdd9a809247098'
                    }
                    'attr-displayConfig': {
                        table: 'sys_ux_lib_component_attr'
                        id: '48db46ae6a3742729c8e16f3e0a418f7'
                    }
                    'attr-dropShadow': {
                        table: 'sys_ux_lib_component_attr'
                        id: '8283971a6c844b6788fa03292410dbe7'
                    }
                    'attr-dropShadowColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: '7e7a7a983f1142e784f9f27641604c39'
                    }
                    'attr-gridColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'a31d708c6a9c4c4199b04828b5cf5c40'
                    }
                    'attr-height': {
                        table: 'sys_ux_lib_component_attr'
                        id: '53b8e04dbfb5402aa34f42163da5995c'
                    }
                    'attr-hoverColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: '2b8d34956f5547bbbc50e909fe77fce6'
                    }
                    'attr-hoverDimOthers': {
                        table: 'sys_ux_lib_component_attr'
                        id: '977047b197994573a8b989aa00190f71'
                    }
                    'attr-hoverHighlight': {
                        table: 'sys_ux_lib_component_attr'
                        id: '25e1b4bb045f43948c875e0f5adec491'
                    }
                    'attr-legendFontSize': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'ea6a231cce4c43f5b7fbdc913d095849'
                    }
                    'attr-legendInteractive': {
                        table: 'sys_ux_lib_component_attr'
                        id: '5a03f061747e469b8e50ecf660d2fa4a'
                    }
                    'attr-legendPosition': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'be7afbb5bb8f49e9b7fdafd69c2bbb24'
                    }
                    'attr-legendShow': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'f9a76a8047354fd68bb4d0ddfb055189'
                    }
                    'attr-lineOpacity': {
                        table: 'sys_ux_lib_component_attr'
                        id: '4e184480d4d64e8e8b4d4cdb73269c7b'
                    }
                    'attr-lineStyle': {
                        table: 'sys_ux_lib_component_attr'
                        id: '5fccad9fe3244d29b4945a7b4baba58a'
                    }
                    'attr-lineWidth': {
                        table: 'sys_ux_lib_component_attr'
                        id: '78dce7ee88d04c54b1435ae67b451bd0'
                    }
                    'attr-markerStyle': {
                        table: 'sys_ux_lib_component_attr'
                        id: '2148645dd463436ba5a0cabba5e09d3b'
                    }
                    'attr-maxXTicks': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'fa6c3ad729de431ba6e73302ed15eb6a'
                    }
                    'attr-pointShape': {
                        table: 'sys_ux_lib_component_attr'
                        id: '923e367fe30a492d821f9463d64b8c95'
                    }
                    'attr-pointSize': {
                        table: 'sys_ux_lib_component_attr'
                        id: '740d83d9ec364881ba45f5bb4f0cfa3f'
                    }
                    'attr-referenceLineColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'a4e0af873817458384561adf3838e136'
                    }
                    'attr-referenceLineLabel': {
                        table: 'sys_ux_lib_component_attr'
                        id: '29a136e1c7a54323a7f5d0b8b4e5f605'
                    }
                    'attr-referenceLineValue': {
                        table: 'sys_ux_lib_component_attr'
                        id: '1f2ed8bd1d2f4223b5e5c4983a69aa4b'
                    }
                    'attr-series': {
                        table: 'sys_ux_lib_component_attr'
                        id: '35c72da856b844ed8718dd8b5a004009'
                    }
                    'attr-seriesLayout': {
                        table: 'sys_ux_lib_component_attr'
                        id: '2657804bd3ef43d1b5bf104042675a8e'
                    }
                    'attr-showCrosshair': {
                        table: 'sys_ux_lib_component_attr'
                        id: '1ccedc17762b4c7d9fbca075bb526c4b'
                    }
                    'attr-showDataLabels': {
                        table: 'sys_ux_lib_component_attr'
                        id: '2d8d26e03eb64626ac23f0163bfdad31'
                    }
                    'attr-showGridlines': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'ce02781e8c3747d6ae96fdc4a2a0aed7'
                    }
                    'attr-showPoints': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'c54eee2cdfb340148aad3c65b6bb321e'
                    }
                    'attr-showTrendLine': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'deed341b3ad04c98a7b0cf26099238d0'
                    }
                    'attr-showXGridlines': {
                        table: 'sys_ux_lib_component_attr'
                        id: '4a75ef3c01f440a2a78902e99163c404'
                    }
                    'attr-stackOffset': {
                        table: 'sys_ux_lib_component_attr'
                        id: '26f6a46864224d228e63a55a6786950a'
                    }
                    'attr-titleColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: '491ae6aeaddd40de8ed78f83d69e2920'
                    }
                    'attr-titleFontSize': {
                        table: 'sys_ux_lib_component_attr'
                        id: '25334c3cdbee4c088b3310d939ee13d3'
                    }
                    'attr-tooltipBackground': {
                        table: 'sys_ux_lib_component_attr'
                        id: '74300f9a176640ce947c7f0a1e33f105'
                    }
                    'attr-tooltipFollowCursor': {
                        table: 'sys_ux_lib_component_attr'
                        id: '9588e24bded940319ddd4bf4e247aee3'
                    }
                    'attr-tooltipFontSize': {
                        table: 'sys_ux_lib_component_attr'
                        id: '89892e8c01354b0faa660f3d126bb14f'
                    }
                    'attr-tooltipMode': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'e88c5fe5fc494b14851b09a299328752'
                    }
                    'attr-tooltipShow': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'b30763eaab9545ed8ebe71d009053080'
                    }
                    'attr-tooltipTemplate': {
                        table: 'sys_ux_lib_component_attr'
                        id: '8faef2167f244fba8d895b19a7f6e4e5'
                    }
                    'attr-tooltipTextColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'ae70714e8dee482ba1d995ea91f0ff91'
                    }
                    'attr-trendLineColor': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'a0bdfe58c58c444e9307040666be894d'
                    }
                    'attr-useSeriesColors': {
                        table: 'sys_ux_lib_component_attr'
                        id: '3b1e010f0e564c5f990f8c18ba5e300d'
                    }
                    'attr-valueLabelPosition': {
                        table: 'sys_ux_lib_component_attr'
                        id: '5c3806e7ec1d40319ef4f40d9c2d3461'
                    }
                    'attr-xAxisFormat': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'cf2af615fd294be696e3d42149490396'
                    }
                    'attr-xAxisLabel': {
                        table: 'sys_ux_lib_component_attr'
                        id: '4d603111d3e54ae3be62d20ed8fc3c3a'
                    }
                    'attr-xAxisType': {
                        table: 'sys_ux_lib_component_attr'
                        id: '879dcf7e21994f13afb57eeadaad6fe9'
                    }
                    'attr-xMax': {
                        table: 'sys_ux_lib_component_attr'
                        id: '9a495c11bedb4348afa74e8ac55669ff'
                    }
                    'attr-xMin': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'f36c3d28c11e4c29954332353895afc1'
                    }
                    'attr-xTickInterval': {
                        table: 'sys_ux_lib_component_attr'
                        id: '0f7d69043bcd46668ed12d664633b53e'
                    }
                    'attr-xTickRotation': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'a5e08a65817746f68faa0b568a91e227'
                    }
                    'attr-yAxisFormat': {
                        table: 'sys_ux_lib_component_attr'
                        id: 'bdaff01294d64a3db0e0c2bb4478607b'
                    }
                    'attr-yAxisLabel': {
                        table: 'sys_ux_lib_component_attr'
                        id: '70fd22683ee34fc4b12cad563a8efe90'
                    }
                    'attr-yAxisTickValues': {
                        table: 'sys_ux_lib_component_attr'
                        id: '96f4c57f3b814a48acc49f687189081b'
                    }
                    'attr-yMax': {
                        table: 'sys_ux_lib_component_attr'
                        id: '6bc1e4a36f2d4502ace1d52be875cd84'
                    }
                    'attr-yMin': {
                        table: 'sys_ux_lib_component_attr'
                        id: '9d9e603af18a4683968a32566cb9d389'
                    }
                    'attr-yScaleType': {
                        table: 'sys_ux_lib_component_attr'
                        id: '3d15c0e5c50749cc9e508f9aed0f9771'
                    }
                    'attr-yTickCount': {
                        table: 'sys_ux_lib_component_attr'
                        id: '52375111af92422aaa80272422650460'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '873a36f57fe645898804e9b69a26b12b'
                    }
                    'd3-chart-data': {
                        table: 'sys_script_include'
                        id: 'ff74ac08d2df4e92bb8114dcf0732d64'
                    }
                    'event-CHART_CLICKED': {
                        table: 'sys_ux_event'
                        id: '81a465fca74b446792f70286af816b80'
                    }
                    'event-POINT_CLICKED': {
                        table: 'sys_ux_event'
                        id: 'ac78b819c1464495a66ad6e8d322160e'
                    }
                    'event-POINT_HOVERED': {
                        table: 'sys_ux_event'
                        id: '431bcec85c7b4712a98f866dc65cd5d7'
                    }
                    'line-chart-component': {
                        table: 'sys_ux_lib_component'
                        id: 'ee8b8955ed83431cbb5fff035656765d'
                    }
                    'line-chart-component-asset': {
                        table: 'sys_ux_lib_component_m2m_asset'
                        id: '8db6df3eabd540b19c90beefac4241bb'
                    }
                    'line-chart-data-broker': {
                        table: 'sys_ux_data_broker_transform'
                        id: 'f6cbe20f746f448a86cc0aea422efb00'
                    }
                    'line-chart-data-broker-execute': {
                        table: 'sys_security_acl'
                        id: '9048cd1e981a4383b1797e4630470489'
                    }
                    'line-chart-data-pa-broker': {
                        table: 'sys_ux_data_broker_transform'
                        id: '9be806c4c89843bd80142c127eb6fe6a'
                    }
                    'line-chart-data-pa-broker-execute': {
                        table: 'sys_security_acl'
                        id: '2a85fc1e46764109a3598170e99dd628'
                    }
                    'line-chart-macroponent': {
                        table: 'sys_ux_macroponent'
                        id: '21b58fb3db40404ab93121d05a2f70f6'
                    }
                    'line-chart-tile-icon': {
                        table: 'db_image'
                        id: '4f4d8a74398e470a8dacc75c069702c8'
                    }
                    'line-chart-toolbox': {
                        table: 'sys_uib_toolbox_component'
                        id: '04dcb716d4794fd9b7c0b61108bd784a'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'ca0c5617c0bb4969961cb06a87b276db'
                    }
                    'src_server_data-brokers_d3-line-chart-data_js': {
                        table: 'sys_module'
                        id: '31459e769d5c4b1b9060f5061fa65479'
                    }
                    'src_server_data-brokers_d3-line-chart-data-pa_js': {
                        table: 'sys_module'
                        id: 'dd188fe3f0414bb08d83e07c8ab6cf21'
                    }
                    'src_server_script-includes_D3ChartData_js': {
                        table: 'sys_module'
                        id: '9cf6f98c777247af88861b80daeaf812'
                    }
                }
                composite: [
                    {
                        table: 'sys_security_acl_role'
                        id: '0b480ca6cdc647c6b81cf219c5ec1db5'
                        key: {
                            sys_security_acl: '2a85fc1e46764109a3598170e99dd628'
                            sys_user_role: {
                                id: '22a8ab11fd1547ed8b51af608ff52fca'
                                key: {
                                    name: 'x_2356682_line_sdk.data_viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '22a8ab11fd1547ed8b51af608ff52fca'
                        key: {
                            name: 'x_2356682_line_sdk.data_viewer'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '646909d4700446cfbb92f84728b6b531'
                        key: {
                            name: 'x-2356682-line-chart-sdk/index'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c941f21de86a460fa23044294afc9121'
                        key: {
                            sys_security_acl: '9048cd1e981a4383b1797e4630470489'
                            sys_user_role: {
                                id: '22a8ab11fd1547ed8b51af608ff52fca'
                                key: {
                                    name: 'x_2356682_line_sdk.data_viewer'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
