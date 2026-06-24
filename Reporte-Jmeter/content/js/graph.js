/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 335.0, "minX": 0.0, "maxY": 2161.0, "series": [{"data": [[0.0, 335.0], [0.1, 335.0], [0.2, 335.0], [0.3, 335.0], [0.4, 340.0], [0.5, 340.0], [0.6, 340.0], [0.7, 342.0], [0.8, 342.0], [0.9, 342.0], [1.0, 360.0], [1.1, 360.0], [1.2, 360.0], [1.3, 361.0], [1.4, 361.0], [1.5, 361.0], [1.6, 373.0], [1.7, 373.0], [1.8, 373.0], [1.9, 391.0], [2.0, 391.0], [2.1, 391.0], [2.2, 407.0], [2.3, 407.0], [2.4, 407.0], [2.5, 409.0], [2.6, 409.0], [2.7, 409.0], [2.8, 418.0], [2.9, 418.0], [3.0, 418.0], [3.1, 427.0], [3.2, 427.0], [3.3, 427.0], [3.4, 429.0], [3.5, 429.0], [3.6, 429.0], [3.7, 432.0], [3.8, 432.0], [3.9, 432.0], [4.0, 440.0], [4.1, 440.0], [4.2, 440.0], [4.3, 443.0], [4.4, 443.0], [4.5, 443.0], [4.6, 448.0], [4.7, 448.0], [4.8, 448.0], [4.9, 452.0], [5.0, 452.0], [5.1, 452.0], [5.2, 456.0], [5.3, 456.0], [5.4, 456.0], [5.5, 457.0], [5.6, 457.0], [5.7, 457.0], [5.8, 474.0], [5.9, 474.0], [6.0, 474.0], [6.1, 481.0], [6.2, 481.0], [6.3, 481.0], [6.4, 481.0], [6.5, 502.0], [6.6, 502.0], [6.7, 502.0], [6.8, 507.0], [6.9, 507.0], [7.0, 507.0], [7.1, 515.0], [7.2, 515.0], [7.3, 515.0], [7.4, 517.0], [7.5, 517.0], [7.6, 517.0], [7.7, 527.0], [7.8, 527.0], [7.9, 527.0], [8.0, 527.0], [8.1, 527.0], [8.2, 527.0], [8.3, 534.0], [8.4, 534.0], [8.5, 534.0], [8.6, 535.0], [8.7, 535.0], [8.8, 535.0], [8.9, 535.0], [9.0, 535.0], [9.1, 535.0], [9.2, 535.0], [9.3, 535.0], [9.4, 535.0], [9.5, 538.0], [9.6, 538.0], [9.7, 538.0], [9.8, 541.0], [9.9, 541.0], [10.0, 541.0], [10.1, 542.0], [10.2, 542.0], [10.3, 542.0], [10.4, 543.0], [10.5, 543.0], [10.6, 543.0], [10.7, 544.0], [10.8, 544.0], [10.9, 544.0], [11.0, 546.0], [11.1, 546.0], [11.2, 546.0], [11.3, 547.0], [11.4, 547.0], [11.5, 547.0], [11.6, 548.0], [11.7, 548.0], [11.8, 548.0], [11.9, 555.0], [12.0, 555.0], [12.1, 555.0], [12.2, 555.0], [12.3, 555.0], [12.4, 555.0], [12.5, 556.0], [12.6, 556.0], [12.7, 556.0], [12.8, 556.0], [12.9, 567.0], [13.0, 567.0], [13.1, 567.0], [13.2, 572.0], [13.3, 572.0], [13.4, 572.0], [13.5, 573.0], [13.6, 573.0], [13.7, 573.0], [13.8, 587.0], [13.9, 587.0], [14.0, 587.0], [14.1, 587.0], [14.2, 587.0], [14.3, 587.0], [14.4, 590.0], [14.5, 590.0], [14.6, 590.0], [14.7, 596.0], [14.8, 596.0], [14.9, 596.0], [15.0, 597.0], [15.1, 597.0], [15.2, 597.0], [15.3, 598.0], [15.4, 598.0], [15.5, 598.0], [15.6, 600.0], [15.7, 600.0], [15.8, 600.0], [15.9, 605.0], [16.0, 605.0], [16.1, 605.0], [16.2, 605.0], [16.3, 605.0], [16.4, 605.0], [16.5, 609.0], [16.6, 609.0], [16.7, 609.0], [16.8, 610.0], [16.9, 610.0], [17.0, 610.0], [17.1, 610.0], [17.2, 610.0], [17.3, 610.0], [17.4, 614.0], [17.5, 614.0], [17.6, 614.0], [17.7, 616.0], [17.8, 616.0], [17.9, 616.0], [18.0, 618.0], [18.1, 618.0], [18.2, 618.0], [18.3, 626.0], [18.4, 626.0], [18.5, 626.0], [18.6, 627.0], [18.7, 627.0], [18.8, 627.0], [18.9, 627.0], [19.0, 628.0], [19.1, 628.0], [19.2, 628.0], [19.3, 628.0], [19.4, 628.0], [19.5, 628.0], [19.6, 628.0], [19.7, 628.0], [19.8, 628.0], [19.9, 629.0], [20.0, 629.0], [20.1, 629.0], [20.2, 629.0], [20.3, 629.0], [20.4, 629.0], [20.5, 631.0], [20.6, 631.0], [20.7, 631.0], [20.8, 635.0], [20.9, 635.0], [21.0, 635.0], [21.1, 639.0], [21.2, 639.0], [21.3, 639.0], [21.4, 643.0], [21.5, 643.0], [21.6, 643.0], [21.7, 643.0], [21.8, 643.0], [21.9, 643.0], [22.0, 645.0], [22.1, 645.0], [22.2, 645.0], [22.3, 646.0], [22.4, 646.0], [22.5, 646.0], [22.6, 650.0], [22.7, 650.0], [22.8, 650.0], [22.9, 651.0], [23.0, 651.0], [23.1, 651.0], [23.2, 651.0], [23.3, 651.0], [23.4, 651.0], [23.5, 651.0], [23.6, 651.0], [23.7, 651.0], [23.8, 652.0], [23.9, 652.0], [24.0, 652.0], [24.1, 653.0], [24.2, 653.0], [24.3, 653.0], [24.4, 653.0], [24.5, 653.0], [24.6, 653.0], [24.7, 653.0], [24.8, 653.0], [24.9, 653.0], [25.0, 655.0], [25.1, 655.0], [25.2, 655.0], [25.3, 655.0], [25.4, 656.0], [25.5, 656.0], [25.6, 656.0], [25.7, 657.0], [25.8, 657.0], [25.9, 657.0], [26.0, 661.0], [26.1, 661.0], [26.2, 661.0], [26.3, 662.0], [26.4, 662.0], [26.5, 662.0], [26.6, 664.0], [26.7, 664.0], [26.8, 664.0], [26.9, 669.0], [27.0, 669.0], [27.1, 669.0], [27.2, 669.0], [27.3, 669.0], [27.4, 669.0], [27.5, 669.0], [27.6, 669.0], [27.7, 669.0], [27.8, 671.0], [27.9, 671.0], [28.0, 671.0], [28.1, 672.0], [28.2, 672.0], [28.3, 672.0], [28.4, 674.0], [28.5, 674.0], [28.6, 674.0], [28.7, 680.0], [28.8, 680.0], [28.9, 680.0], [29.0, 681.0], [29.1, 681.0], [29.2, 681.0], [29.3, 684.0], [29.4, 684.0], [29.5, 684.0], [29.6, 684.0], [29.7, 684.0], [29.8, 684.0], [29.9, 695.0], [30.0, 695.0], [30.1, 695.0], [30.2, 696.0], [30.3, 696.0], [30.4, 696.0], [30.5, 703.0], [30.6, 703.0], [30.7, 703.0], [30.8, 703.0], [30.9, 703.0], [31.0, 703.0], [31.1, 703.0], [31.2, 703.0], [31.3, 703.0], [31.4, 703.0], [31.5, 705.0], [31.6, 705.0], [31.7, 705.0], [31.8, 708.0], [31.9, 708.0], [32.0, 708.0], [32.1, 711.0], [32.2, 711.0], [32.3, 711.0], [32.4, 712.0], [32.5, 712.0], [32.6, 712.0], [32.7, 713.0], [32.8, 713.0], [32.9, 713.0], [33.0, 717.0], [33.1, 717.0], [33.2, 717.0], [33.3, 718.0], [33.4, 718.0], [33.5, 718.0], [33.6, 719.0], [33.7, 719.0], [33.8, 719.0], [33.9, 721.0], [34.0, 721.0], [34.1, 721.0], [34.2, 725.0], [34.3, 725.0], [34.4, 725.0], [34.5, 733.0], [34.6, 733.0], [34.7, 733.0], [34.8, 739.0], [34.9, 739.0], [35.0, 739.0], [35.1, 743.0], [35.2, 743.0], [35.3, 743.0], [35.4, 744.0], [35.5, 744.0], [35.6, 744.0], [35.7, 749.0], [35.8, 749.0], [35.9, 749.0], [36.0, 749.0], [36.1, 749.0], [36.2, 749.0], [36.3, 749.0], [36.4, 749.0], [36.5, 749.0], [36.6, 750.0], [36.7, 750.0], [36.8, 750.0], [36.9, 751.0], [37.0, 751.0], [37.1, 751.0], [37.2, 752.0], [37.3, 752.0], [37.4, 752.0], [37.5, 755.0], [37.6, 755.0], [37.7, 755.0], [37.8, 755.0], [37.9, 763.0], [38.0, 763.0], [38.1, 763.0], [38.2, 764.0], [38.3, 764.0], [38.4, 764.0], [38.5, 768.0], [38.6, 768.0], [38.7, 768.0], [38.8, 778.0], [38.9, 778.0], [39.0, 778.0], [39.1, 780.0], [39.2, 780.0], [39.3, 780.0], [39.4, 794.0], [39.5, 794.0], [39.6, 794.0], [39.7, 797.0], [39.8, 797.0], [39.9, 797.0], [40.0, 797.0], [40.1, 797.0], [40.2, 797.0], [40.3, 799.0], [40.4, 799.0], [40.5, 799.0], [40.6, 801.0], [40.7, 801.0], [40.8, 801.0], [40.9, 804.0], [41.0, 804.0], [41.1, 804.0], [41.2, 805.0], [41.3, 805.0], [41.4, 805.0], [41.5, 805.0], [41.6, 805.0], [41.7, 805.0], [41.8, 806.0], [41.9, 806.0], [42.0, 806.0], [42.1, 807.0], [42.2, 807.0], [42.3, 807.0], [42.4, 809.0], [42.5, 809.0], [42.6, 809.0], [42.7, 810.0], [42.8, 810.0], [42.9, 810.0], [43.0, 810.0], [43.1, 810.0], [43.2, 810.0], [43.3, 815.0], [43.4, 815.0], [43.5, 815.0], [43.6, 817.0], [43.7, 817.0], [43.8, 817.0], [43.9, 817.0], [44.0, 818.0], [44.1, 818.0], [44.2, 818.0], [44.3, 818.0], [44.4, 818.0], [44.5, 818.0], [44.6, 819.0], [44.7, 819.0], [44.8, 819.0], [44.9, 824.0], [45.0, 824.0], [45.1, 824.0], [45.2, 829.0], [45.3, 829.0], [45.4, 829.0], [45.5, 829.0], [45.6, 829.0], [45.7, 829.0], [45.8, 836.0], [45.9, 836.0], [46.0, 836.0], [46.1, 840.0], [46.2, 840.0], [46.3, 840.0], [46.4, 841.0], [46.5, 841.0], [46.6, 841.0], [46.7, 842.0], [46.8, 842.0], [46.9, 842.0], [47.0, 843.0], [47.1, 843.0], [47.2, 843.0], [47.3, 843.0], [47.4, 843.0], [47.5, 843.0], [47.6, 844.0], [47.7, 844.0], [47.8, 844.0], [47.9, 850.0], [48.0, 850.0], [48.1, 850.0], [48.2, 852.0], [48.3, 852.0], [48.4, 852.0], [48.5, 860.0], [48.6, 860.0], [48.7, 860.0], [48.8, 868.0], [48.9, 868.0], [49.0, 868.0], [49.1, 868.0], [49.2, 868.0], [49.3, 868.0], [49.4, 870.0], [49.5, 870.0], [49.6, 870.0], [49.7, 871.0], [49.8, 871.0], [49.9, 871.0], [50.0, 872.0], [50.1, 872.0], [50.2, 872.0], [50.3, 872.0], [50.4, 874.0], [50.5, 874.0], [50.6, 874.0], [50.7, 876.0], [50.8, 876.0], [50.9, 876.0], [51.0, 880.0], [51.1, 880.0], [51.2, 880.0], [51.3, 883.0], [51.4, 883.0], [51.5, 883.0], [51.6, 886.0], [51.7, 886.0], [51.8, 886.0], [51.9, 889.0], [52.0, 889.0], [52.1, 889.0], [52.2, 890.0], [52.3, 890.0], [52.4, 890.0], [52.5, 890.0], [52.6, 890.0], [52.7, 890.0], [52.8, 891.0], [52.9, 891.0], [53.0, 891.0], [53.1, 893.0], [53.2, 893.0], [53.3, 893.0], [53.4, 894.0], [53.5, 894.0], [53.6, 894.0], [53.7, 894.0], [53.8, 894.0], [53.9, 894.0], [54.0, 900.0], [54.1, 900.0], [54.2, 900.0], [54.3, 901.0], [54.4, 901.0], [54.5, 901.0], [54.6, 906.0], [54.7, 906.0], [54.8, 906.0], [54.9, 909.0], [55.0, 909.0], [55.1, 909.0], [55.2, 911.0], [55.3, 911.0], [55.4, 911.0], [55.5, 914.0], [55.6, 914.0], [55.7, 914.0], [55.8, 925.0], [55.9, 925.0], [56.0, 925.0], [56.1, 927.0], [56.2, 927.0], [56.3, 927.0], [56.4, 927.0], [56.5, 933.0], [56.6, 933.0], [56.7, 933.0], [56.8, 935.0], [56.9, 935.0], [57.0, 935.0], [57.1, 935.0], [57.2, 935.0], [57.3, 935.0], [57.4, 936.0], [57.5, 936.0], [57.6, 936.0], [57.7, 937.0], [57.8, 937.0], [57.9, 937.0], [58.0, 945.0], [58.1, 945.0], [58.2, 945.0], [58.3, 947.0], [58.4, 947.0], [58.5, 947.0], [58.6, 957.0], [58.7, 957.0], [58.8, 957.0], [58.9, 958.0], [59.0, 958.0], [59.1, 958.0], [59.2, 959.0], [59.3, 959.0], [59.4, 959.0], [59.5, 961.0], [59.6, 961.0], [59.7, 961.0], [59.8, 964.0], [59.9, 964.0], [60.0, 964.0], [60.1, 969.0], [60.2, 969.0], [60.3, 969.0], [60.4, 970.0], [60.5, 970.0], [60.6, 970.0], [60.7, 976.0], [60.8, 976.0], [60.9, 976.0], [61.0, 980.0], [61.1, 980.0], [61.2, 980.0], [61.3, 983.0], [61.4, 983.0], [61.5, 983.0], [61.6, 984.0], [61.7, 984.0], [61.8, 984.0], [61.9, 986.0], [62.0, 986.0], [62.1, 986.0], [62.2, 987.0], [62.3, 987.0], [62.4, 987.0], [62.5, 989.0], [62.6, 989.0], [62.7, 989.0], [62.8, 989.0], [62.9, 991.0], [63.0, 991.0], [63.1, 991.0], [63.2, 991.0], [63.3, 991.0], [63.4, 991.0], [63.5, 991.0], [63.6, 991.0], [63.7, 991.0], [63.8, 992.0], [63.9, 992.0], [64.0, 992.0], [64.1, 992.0], [64.2, 992.0], [64.3, 992.0], [64.4, 993.0], [64.5, 993.0], [64.6, 993.0], [64.7, 994.0], [64.8, 994.0], [64.9, 994.0], [65.0, 996.0], [65.1, 996.0], [65.2, 996.0], [65.3, 998.0], [65.4, 998.0], [65.5, 998.0], [65.6, 999.0], [65.7, 999.0], [65.8, 999.0], [65.9, 999.0], [66.0, 999.0], [66.1, 999.0], [66.2, 1000.0], [66.3, 1000.0], [66.4, 1000.0], [66.5, 1001.0], [66.6, 1001.0], [66.7, 1001.0], [66.8, 1007.0], [66.9, 1007.0], [67.0, 1007.0], [67.1, 1009.0], [67.2, 1009.0], [67.3, 1009.0], [67.4, 1010.0], [67.5, 1010.0], [67.6, 1010.0], [67.7, 1012.0], [67.8, 1012.0], [67.9, 1012.0], [68.0, 1021.0], [68.1, 1021.0], [68.2, 1021.0], [68.3, 1024.0], [68.4, 1024.0], [68.5, 1024.0], [68.6, 1029.0], [68.7, 1029.0], [68.8, 1029.0], [68.9, 1029.0], [69.0, 1035.0], [69.1, 1035.0], [69.2, 1035.0], [69.3, 1037.0], [69.4, 1037.0], [69.5, 1037.0], [69.6, 1040.0], [69.7, 1040.0], [69.8, 1040.0], [69.9, 1042.0], [70.0, 1042.0], [70.1, 1042.0], [70.2, 1043.0], [70.3, 1043.0], [70.4, 1043.0], [70.5, 1047.0], [70.6, 1047.0], [70.7, 1047.0], [70.8, 1048.0], [70.9, 1048.0], [71.0, 1048.0], [71.1, 1050.0], [71.2, 1050.0], [71.3, 1050.0], [71.4, 1053.0], [71.5, 1053.0], [71.6, 1053.0], [71.7, 1054.0], [71.8, 1054.0], [71.9, 1054.0], [72.0, 1057.0], [72.1, 1057.0], [72.2, 1057.0], [72.3, 1070.0], [72.4, 1070.0], [72.5, 1070.0], [72.6, 1078.0], [72.7, 1078.0], [72.8, 1078.0], [72.9, 1079.0], [73.0, 1079.0], [73.1, 1079.0], [73.2, 1081.0], [73.3, 1081.0], [73.4, 1081.0], [73.5, 1084.0], [73.6, 1084.0], [73.7, 1084.0], [73.8, 1084.0], [73.9, 1084.0], [74.0, 1084.0], [74.1, 1086.0], [74.2, 1086.0], [74.3, 1086.0], [74.4, 1095.0], [74.5, 1095.0], [74.6, 1095.0], [74.7, 1098.0], [74.8, 1098.0], [74.9, 1098.0], [75.0, 1098.0], [75.1, 1103.0], [75.2, 1103.0], [75.3, 1103.0], [75.4, 1104.0], [75.5, 1104.0], [75.6, 1104.0], [75.7, 1109.0], [75.8, 1109.0], [75.9, 1109.0], [76.0, 1117.0], [76.1, 1117.0], [76.2, 1117.0], [76.3, 1122.0], [76.4, 1122.0], [76.5, 1122.0], [76.6, 1128.0], [76.7, 1128.0], [76.8, 1128.0], [76.9, 1134.0], [77.0, 1134.0], [77.1, 1134.0], [77.2, 1139.0], [77.3, 1139.0], [77.4, 1139.0], [77.5, 1141.0], [77.6, 1141.0], [77.7, 1141.0], [77.8, 1144.0], [77.9, 1144.0], [78.0, 1144.0], [78.1, 1148.0], [78.2, 1148.0], [78.3, 1148.0], [78.4, 1155.0], [78.5, 1155.0], [78.6, 1155.0], [78.7, 1156.0], [78.8, 1156.0], [78.9, 1156.0], [79.0, 1157.0], [79.1, 1157.0], [79.2, 1157.0], [79.3, 1157.0], [79.4, 1157.0], [79.5, 1157.0], [79.6, 1158.0], [79.7, 1158.0], [79.8, 1158.0], [79.9, 1163.0], [80.0, 1163.0], [80.1, 1163.0], [80.2, 1168.0], [80.3, 1168.0], [80.4, 1168.0], [80.5, 1181.0], [80.6, 1181.0], [80.7, 1181.0], [80.8, 1182.0], [80.9, 1182.0], [81.0, 1182.0], [81.1, 1184.0], [81.2, 1184.0], [81.3, 1184.0], [81.4, 1184.0], [81.5, 1186.0], [81.6, 1186.0], [81.7, 1186.0], [81.8, 1188.0], [81.9, 1188.0], [82.0, 1188.0], [82.1, 1190.0], [82.2, 1190.0], [82.3, 1190.0], [82.4, 1192.0], [82.5, 1192.0], [82.6, 1192.0], [82.7, 1193.0], [82.8, 1193.0], [82.9, 1193.0], [83.0, 1197.0], [83.1, 1197.0], [83.2, 1197.0], [83.3, 1202.0], [83.4, 1202.0], [83.5, 1202.0], [83.6, 1215.0], [83.7, 1215.0], [83.8, 1215.0], [83.9, 1226.0], [84.0, 1226.0], [84.1, 1226.0], [84.2, 1236.0], [84.3, 1236.0], [84.4, 1236.0], [84.5, 1256.0], [84.6, 1256.0], [84.7, 1256.0], [84.8, 1266.0], [84.9, 1266.0], [85.0, 1266.0], [85.1, 1268.0], [85.2, 1268.0], [85.3, 1268.0], [85.4, 1281.0], [85.5, 1281.0], [85.6, 1281.0], [85.7, 1286.0], [85.8, 1286.0], [85.9, 1286.0], [86.0, 1290.0], [86.1, 1290.0], [86.2, 1290.0], [86.3, 1296.0], [86.4, 1296.0], [86.5, 1296.0], [86.6, 1297.0], [86.7, 1297.0], [86.8, 1297.0], [86.9, 1301.0], [87.0, 1301.0], [87.1, 1301.0], [87.2, 1318.0], [87.3, 1318.0], [87.4, 1318.0], [87.5, 1318.0], [87.6, 1322.0], [87.7, 1322.0], [87.8, 1322.0], [87.9, 1326.0], [88.0, 1326.0], [88.1, 1326.0], [88.2, 1343.0], [88.3, 1343.0], [88.4, 1343.0], [88.5, 1345.0], [88.6, 1345.0], [88.7, 1345.0], [88.8, 1345.0], [88.9, 1345.0], [89.0, 1345.0], [89.1, 1349.0], [89.2, 1349.0], [89.3, 1349.0], [89.4, 1352.0], [89.5, 1352.0], [89.6, 1352.0], [89.7, 1353.0], [89.8, 1353.0], [89.9, 1353.0], [90.0, 1354.0], [90.1, 1354.0], [90.2, 1354.0], [90.3, 1366.0], [90.4, 1366.0], [90.5, 1366.0], [90.6, 1368.0], [90.7, 1368.0], [90.8, 1368.0], [90.9, 1369.0], [91.0, 1369.0], [91.1, 1369.0], [91.2, 1378.0], [91.3, 1378.0], [91.4, 1378.0], [91.5, 1385.0], [91.6, 1385.0], [91.7, 1385.0], [91.8, 1389.0], [91.9, 1389.0], [92.0, 1389.0], [92.1, 1400.0], [92.2, 1400.0], [92.3, 1400.0], [92.4, 1402.0], [92.5, 1402.0], [92.6, 1402.0], [92.7, 1403.0], [92.8, 1403.0], [92.9, 1403.0], [93.0, 1407.0], [93.1, 1407.0], [93.2, 1407.0], [93.3, 1409.0], [93.4, 1409.0], [93.5, 1409.0], [93.6, 1412.0], [93.7, 1412.0], [93.8, 1412.0], [93.9, 1412.0], [94.0, 1439.0], [94.1, 1439.0], [94.2, 1439.0], [94.3, 1440.0], [94.4, 1440.0], [94.5, 1440.0], [94.6, 1452.0], [94.7, 1452.0], [94.8, 1452.0], [94.9, 1464.0], [95.0, 1464.0], [95.1, 1464.0], [95.2, 1464.0], [95.3, 1464.0], [95.4, 1464.0], [95.5, 1465.0], [95.6, 1465.0], [95.7, 1465.0], [95.8, 1470.0], [95.9, 1470.0], [96.0, 1470.0], [96.1, 1500.0], [96.2, 1500.0], [96.3, 1500.0], [96.4, 1506.0], [96.5, 1506.0], [96.6, 1506.0], [96.7, 1521.0], [96.8, 1521.0], [96.9, 1521.0], [97.0, 1559.0], [97.1, 1559.0], [97.2, 1559.0], [97.3, 1565.0], [97.4, 1565.0], [97.5, 1565.0], [97.6, 1583.0], [97.7, 1583.0], [97.8, 1583.0], [97.9, 1627.0], [98.0, 1627.0], [98.1, 1627.0], [98.2, 1724.0], [98.3, 1724.0], [98.4, 1724.0], [98.5, 1734.0], [98.6, 1734.0], [98.7, 1734.0], [98.8, 1836.0], [98.9, 1836.0], [99.0, 1836.0], [99.1, 1846.0], [99.2, 1846.0], [99.3, 1846.0], [99.4, 1859.0], [99.5, 1859.0], [99.6, 1859.0], [99.7, 2161.0], [99.8, 2161.0], [99.9, 2161.0], [100.0, 2161.0]], "isOverall": false, "label": "Login", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 300.0, "maxY": 49.0, "series": [{"data": [[2100.0, 1.0], [600.0, 49.0], [700.0, 33.0], [800.0, 44.0], [900.0, 40.0], [1000.0, 29.0], [1100.0, 27.0], [300.0, 7.0], [1200.0, 12.0], [1300.0, 17.0], [1400.0, 13.0], [1500.0, 6.0], [400.0, 14.0], [1600.0, 1.0], [1700.0, 2.0], [1800.0, 3.0], [500.0, 30.0]], "isOverall": false, "label": "Login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2100.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 12.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 295.0, "series": [{"data": [[0.0, 21.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 295.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 12.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 9.676190476190476, "minX": 1.78112862E12, "maxY": 9.950672645739905, "series": [{"data": [[1.78112868E12, 9.676190476190476], [1.78112862E12, 9.950672645739905]], "isOverall": false, "label": "Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78112868E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 493.14285714285717, "minX": 5.0, "maxY": 920.6012658227846, "series": [{"data": [[9.0, 565.3333333333334], [5.0, 493.14285714285717], [10.0, 920.6012658227846], [6.0, 655.0], [7.0, 653.0]], "isOverall": false, "label": "Login", "isController": false}, {"data": [[9.86280487804877, 906.6036585365852]], "isOverall": false, "label": "Login-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 10.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 472.5, "minX": 1.78112862E12, "maxY": 3229.4, "series": [{"data": [[1.78112868E12, 1520.8333333333333], [1.78112862E12, 3229.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.78112868E12, 472.5], [1.78112862E12, 1003.5]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78112868E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 877.8000000000001, "minX": 1.78112862E12, "maxY": 920.1659192825114, "series": [{"data": [[1.78112868E12, 877.8000000000001], [1.78112862E12, 920.1659192825114]], "isOverall": false, "label": "Login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78112868E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 875.0190476190476, "minX": 1.78112862E12, "maxY": 914.8161434977576, "series": [{"data": [[1.78112868E12, 875.0190476190476], [1.78112862E12, 914.8161434977576]], "isOverall": false, "label": "Login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78112868E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.78112862E12, "maxY": 0.08968609865470842, "series": [{"data": [[1.78112868E12, 0.0], [1.78112862E12, 0.08968609865470842]], "isOverall": false, "label": "Login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78112868E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 335.0, "minX": 1.78112862E12, "maxY": 2161.0, "series": [{"data": [[1.78112868E12, 1627.0], [1.78112862E12, 2161.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.78112868E12, 373.0], [1.78112862E12, 335.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.78112868E12, 1391.0], [1.78112862E12, 1349.2]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.78112868E12, 1624.36], [1.78112862E12, 1855.8799999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.78112868E12, 840.0], [1.78112862E12, 876.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.78112868E12, 1431.5999999999997], [1.78112862E12, 1464.8]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78112868E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 387.0, "minX": 2.0, "maxY": 1054.0, "series": [{"data": [[2.0, 387.0], [8.0, 843.0], [16.0, 840.5], [9.0, 980.0], [10.0, 1000.0], [5.0, 1028.0], [11.0, 899.5], [12.0, 780.0], [13.0, 871.5], [7.0, 1054.0], [15.0, 648.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 16.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 385.5, "minX": 2.0, "maxY": 1054.0, "series": [{"data": [[2.0, 385.5], [8.0, 837.5], [16.0, 840.5], [9.0, 956.0], [10.0, 997.5], [5.0, 1026.0], [11.0, 899.0], [12.0, 779.5], [13.0, 871.5], [7.0, 1054.0], [15.0, 648.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 16.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 1.5833333333333333, "minX": 1.78112862E12, "maxY": 3.8833333333333333, "series": [{"data": [[1.78112868E12, 1.5833333333333333], [1.78112862E12, 3.8833333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78112868E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 1.75, "minX": 1.78112862E12, "maxY": 3.716666666666667, "series": [{"data": [[1.78112868E12, 1.75], [1.78112862E12, 3.716666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.78112868E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 1.75, "minX": 1.78112862E12, "maxY": 3.716666666666667, "series": [{"data": [[1.78112868E12, 1.75], [1.78112862E12, 3.716666666666667]], "isOverall": false, "label": "Login-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78112868E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 1.75, "minX": 1.78112862E12, "maxY": 3.716666666666667, "series": [{"data": [[1.78112868E12, 1.75], [1.78112862E12, 3.716666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.78112868E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

