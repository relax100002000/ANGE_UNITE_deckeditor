/*
	異圖資料（官網カードリスト的圖）
	- 通常      : 固定セット版 (card_info.js 的 SRC)
	- ホイル    : ブリリアントパック收錄的ホイル版 (N-XXX_foil.png)，第1～6弾全部的通常カード都有
	- パラレル  : ブリリアントパック的パラレル (N-XXXP_foil.png)，每弾 5 種
	新弾時：在 ALT_PARALLEL 加上該弾的パラレル番號、ALT_FOIL_SETS 加上弾數。
*/

const ALT_FOIL_SETS = ["1", "2", "3", "4", "5", "6"];

const ALT_PARALLEL = {
	"1": ["008", "022", "032", "043", "059"],
	"2": ["009", "021", "033", "038", "056"],
	"3": ["012", "019", "033", "042", "059"],
	"4": ["009", "031", "044", "046", "054"],
	"5": ["002", "021", "028", "043", "057"],
	"6": ["008", "019", "029", "041", "054"]
};

// ALT_ART[カード番号] = [[ラベル(キー), 圖片網址, 収録], ...]（第1個是通常版）
var ALT_ART = {};

(function() {
	var base = "https://ange-unite.com/_assets_/hjangeunite/";
	for(var i = 0; i < cardData.length; i++)
	{
		var id = cardData[i][ID];
		var m = id.match(/^(\d)-(\d{3})$/);
		if(!m || ALT_FOIL_SETS.indexOf(m[1]) == -1) continue;
		var dir = base + "cardlist0" + m[1] + "/large/";
		var pack = "ブリリアントパック Vol." + m[1];
		var list = [["通常", cardData[i][SRC], productLabel_alt(m[1])]];
		list.push(["ホイル", dir + id + "_foil.png", pack]);
		if((ALT_PARALLEL[m[1]] || []).indexOf(m[2]) != -1) list.push(["パラレル", dir + id + "P_foil.png", pack]);
		ALT_ART[id] = list;
	}

	function productLabel_alt(code)
	{
		for(var k = 0; k < PRODUCT_LIST.length; k++) if(PRODUCT_LIST[k][0] == code) return PRODUCT_LIST[k][1];
		return code;
	}
})();
