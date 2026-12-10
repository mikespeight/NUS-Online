var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
	let window = _____WB$wombat$assign$function_____("window");
	let self = _____WB$wombat$assign$function_____("self");
	let document = _____WB$wombat$assign$function_____("document");
	let location = _____WB$wombat$assign$function_____("location");
	let top = _____WB$wombat$assign$function_____("top");
	let parent = _____WB$wombat$assign$function_____("parent");
	let frames = _____WB$wombat$assign$function_____("frames");
	let opener = _____WB$wombat$assign$function_____("opener");
	function changeto(highlightcolor){
		source=event.srcElement
		if (source.tagName=="TR"||source.tagName=="TABLE")
			return

		while(source.tagName!="TD")
			source=source.parentElement

		if (source.style.backgroundColor!=highlightcolor&&source.id!="ignore")
			source.style.backgroundColor=highlightcolor
	}

	function changeback(originalcolor){
		if (event.fromElement.contains(event.toElement)||source.contains(event.toElement)||source.id=="ignore")
			return

		if (event.toElement!=source)
			source.style.backgroundColor=originalcolor
	}

	/* browser sensing*/
	/* Setup boolean vars */

	var isnew = 0;
	var isie4 = 0;
	var isns4 = 0;
	var isnav6up = 0;

	/* determine navigator version */

	var brow =((navigator.appName)+(parseInt(navigator.appVersion)));

	/* assignment */

	if(parseInt(navigator.appVersion)>=5){
		if(brow == "Netscape5")
			isnav6up = 1;
		isnew = 1;
	}
	else if(brow == "Netscape4"){
		if(parseInt(navigator.appVersion)>=5)
			isnav6up = 1;
		isns4 = 1;
	}
	else if(brow == "Microsoft Internet Explorer4"){
		isie4 = 1;
	}

	if(isns4 || isie4 || isnew){
		nest = (isns4) ? "document.MainContent." : "";
		docObj = (isns4) ? "document" : "document.all";
		styleObj = (isns4) ? "" : ".style";
	}

	var LeftVisible="LocalPodNoLogin";
	var TopVisible="PersonalPodTop";


	function allow(src){
		var loc = 'location = '+window.location;
		var ok = 0;

		if (!(loc.match(/stage/))){
//		alert("in Allow Pos1");
			if ((isns4) || (isnav6up))
				parentObj = "window";
			else
				parentObj = "window.parent";

			if (parentObj.username == 'public'){

				if ( ( !(src.match(/pims\//))  ) && ( !(src.match(/deals/)) ) && ( !(src.match(/bannerURL/)) ) ) {
					return 1;
				}
				else {
					if ( ( window.parent.itm_active_status == '9' ) || ( window.parent.itm_active_status == '0' ) ) {
						return 1;
					}
					else {
						// deals main page allowed, but not if any querystrings passed to it
						if (src.match(/deals.php/)) {
							if (!src.match(/.php\?/))
								return 1;
						}
					}
				}
			}
			else {
				return 1;
			}
		} else {
			//alert("in Allow Pos2");
			// Set ok to true if on stage
			return 1;
		}
		return 0;
	}


	function layer_src(object,target){
		if(isnav6up){
			document.getElementById(object).src=target;
		}
		else{

			dom=eval(docObj+'.'+object);
			dom = MM_findObj(object);
			dom.src=target;
		}
	}


	function main_src(src){

		var tmpSrc = src;

		var loc = 'location = '+window.location;
		var ok = 0;

		if (!(tmpSrc.match(/local/))){
			window.parent.mainContentsrc = tmpSrc;
		}
		else {
			if ((tmpSrc.match(/\.php/)))
				window.parent.mainContentsrc = tmpSrc;
			else
				tmpSrc = 'https://web.archive.org/web/20020807000205/http://stage.nusonline.co.uk'+tmpSrc;
		}

		if (allow(tmpSrc)){
			if(isnav6up){
				window.location = tmpSrc;
			}
			else{
				if(document.all){
					window.location = tmpSrc;
				}
				else{
					dom=eval(docObj+'.MainContent');
					dom = MM_findObj('MainContent');
					//mainContentsrc = tmpSrc;
					dom.src=tmpSrc;
				}
			}
		}
		else {
			popUpSml('/popups/registration_reminder');
		}
	}

	/*
	function MM_findObj(n, d) { //v3.0
	  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
	  d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
	  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
	  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document); return x;
	}*/

	function MM_findObj(n, d) { //v4.0
		var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
			d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
		if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
		for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document);
		if(!x && document.getElementById) x=document.getElementById(n); return x;
	}


	function toggleVisLeft(object){

		if(isnav6up){

			document.getElementById(LeftVisible).style.visibility="hidden";
			document.getElementById(object).style.visibility="visible";
			LeftVisible=object;
		}
		else{
			dom=eval(docObj+'.'+LeftVisible+styleObj);
			dom.visibility="hidden";
			dom=eval(docObj+'.'+object+styleObj);
			dom.visibility="visible";
			LeftVisible=object;
		}
	}
	function toggleVisTop(object){
		if(isnav6up){
			document.getElementById(TopVisible).style.visibility="hidden";
			document.getElementById(object).style.visibility="visible";
			TopVisible=object;
		}
		else{
			dom=eval(docObj+'.'+TopVisible+styleObj);
			dom.visibility="hidden";
			dom=eval(docObj+'.'+object+styleObj);
			dom.visibility="visible";
			TopVisible=object;
		}
	}


	function swap_area(url){

		var area='none';

		re = /local/;
		if (re.test(url)){area='local';}

		re = /national/;
		if (re.test(url)){area='national';}

		re = /personal/;
		if (re.test(url)){area='personal';}

		re = /users/;
		if (re.test(url)){area='personal';}

		if (area == 'local') {
			toggleVisLeft('NationalPod');
			toggleVisTop('PersonalPodTop');
			layer_src('MainContent',url);
		}

		if (area == 'national'){
			toggleVisLeft('LocalPod');
			toggleVisTop('PersonalPodTop');
			layer_src('MainContent',url);
		}

		if (area == 'personal'){
			toggleVisLeft('LocalPod');
			toggleVisTop('NationalPodTop');
			layer_src('MainContent',url);
		}

		alert("area was "+area);
		if (area == 'none'){
			layer_src('MainContent',url);
		}
	}



	function swap_no_login(url){
		var area;

		re = /national/;
		if (re.test(url)){area='national';}

		if (area == 'national'){
			toggleVisTop('LoginPod');
			layer_src('MainContent',url);
		} else {
			toggleVisTop('NationalPodTop');
			layer_src('MainContent',url);
		}
	}



	var AdminNavStatus = 0;

	function toggleAdminNav()
	{
		(AdminNavStatus) ? AdminNavStatus = 0 : AdminNavStatus = 1;

		if (AdminNavStatus)
		{
			if(isnav6up){
				document.getElementById('AdminNav').style.visibility = "visible";
			}
			else{
				obj=eval(nest+docObj+'.AdminNav'+styleObj);
				obj.visibility = 'visible';
			}
		}
		else {
			if(isnav6up){
				document.getElementById('AdminNav').style.visibility = "hidden";
			}
			else{
				obj=eval(nest+docObj+'.AdminNav'+styleObj);
				obj.visibility = 'hidden';
			}
		}
	}


	function pageLoaded(){
		waitPageLoaded =1;
		alert(waitPageLoaded)
	}

	function popUpSubscribe(target){
		window.open(target,"pims","toolbar=no,location=no,directories=no,status=no,scrollbars=no,menubar=no,resizable=no,copyhistory=no,width=574,height=274")
	}

	function popUpReg(target){
		if ( (isns4) && (!isnav6up) )
			window.open(target,"reg","toolbar=no,location=no,directories=no,status=no,scrollbars=no,menubar=no,resizable=no,copyhistory=no,width=607,height=319");
		else
			layer_src('MainContent',target);
//	window.open(target,"reg","toolbar=no,location=no,directories=no,status=no,scrollbars=no,menubar=no,resizable=no,copyhistory=no,width=607,height=319")
	}


	function popUpPims(target){
		window.open(target,"pims","toolbar=no,location=no,directories=no,status=no,scrollbars=yes,menubar=no,resizable=no,copyhistory=no,width=607,height=526")
	}

	function popUpPimsWide(target){
		window.open(target,"pimsWide","toolbar=no,location=no,directories=no,status=no,scrollbars=yes,menubar=no,resizable=no,copyhistory=no,width=687,height=526")
	}


	function popUpLg(target){
		if (allow(target)){		window.open(target,"nusonlineLg","toolbar=no,location=no,directories=no,status=no,scrollbars=yes,menubar=no,resizable=yes,copyhistory=no,width=645,height=526")
		}
		else {
			popUpSml('/popups/registration_reminder');
		}
	}

// We define this out here so that open and clsoe window functions have a handle to it

	function popUpSml(target){
		var hwndWindowSmall;
		hwndWindowSmall= window.open(target,"nusonlineSml","toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no,copyhistory=no,width=574,height=266");
		if (hwndWindowSmall.opener == null) hwndWindowSmall.opener = self;
	}

	function closeSmall() {
		var hwndWindowSmall;
		hwndWindowSmall= window.open("","nusonlineSml","toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no,copyhistory=no,width=574,height=266");
		if (hwndWindowSmall.opener == null) hwndWindowSmall.opener = self;
		hwndWindowSmall.close();
	}


	function popUpMed(target){
		window.open(target,"nusonlineMed","toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no,copyhistory=no,width=574,height=510")
	}

	function rotateTop() {
		// added by carl, to keep code and stop existing routine
		return 0;

		if (username != 'public'){
			if (document.images) {
				thisAdTop++
				if (thisAdTop == imgCtTop) {
					thisAdTop = 0
				}
				if(isnav6up){
					document.getElementById('adBannerTop').src=majAdImages[thisAdTop]
				}
				else{
					if(document.layers){
						//alert("old nav")
						document.layers.TopBanner.document.images[0].src=majAdImages[thisAdTop]
					}
					else if(document.all){
						//alert("ie")
						document.all.adBannerTop.src=majAdImages[thisAdTop]
					}
				}
				setTimeout("rotateTop()", (majAddTime[thisAdTop] - 1) * 1000)
			}
		}
	}

	function rotate1() {

		return 0;
		if (document.images) {
			thisAd1++
			if (thisAd1 == imgCt1) {
				thisAd1 = 0
			}
			if(isnav6up){
				document.getElementById('adBanner1').src=adImages1[thisAd1]
			}
			else{
				if(document.layers){
					document.layers.Banner1.document.images[0].src=adImages1[thisAd1]
				}
				else if(document.all){
					document.all.adBanner1.src=adImages1[thisAd1]
				}
			}
			setTimeout("rotate1()", (addTime1[thisAd1] + 2) * 1000)
		}
	}

	function rotate2() {
		return 0;
		if (document.images) {
			thisAd2++
			if (thisAd2 == imgCt2) {
				thisAd2 = 0
			}
			if(isnav6up){
				document.getElementById('adBanner2').src=adImages2[thisAd2]
			}
			else{
				if(document.layers){
					document.layers.Banner2.document.images[0].src=adImages2[thisAd2]
				}
				else if(document.all){
					document.all.adBanner2.src=adImages2[thisAd2]
				}
			}
			setTimeout("rotate2()", addTime2[thisAd2] * 1000)
		}
	}

	function newLocationTop() {
		if (username != 'public'){
			popUpLg(majAdURL[thisAdTop])
		} else {
			popUpSml('/popups/registration_reminder');
		}
	}

	function newLocation1() {
		if (username != 'public'){
			popUpLg(adURL1[thisAd1])
		} else {
			popUpSml('/popups/registration_reminder');
		}
	}
	function newLocation2() {
		if (username != 'public'){
			popUpLg(adURL2[thisAd2])
		} else {
			popUpSml('/popups/registration_reminder');
		}
	}

	function addRotate(){
		rotateTop()
		rotate1()
		rotate2()
	}

// Carl's function to show bannerURL
	function showBannerAdd(bannerURL) {
		var strQuery;
		var iPos;
		if (username != 'public'){
			popUpLg(bannerURL)
		} else {

			iPos = bannerURL.indexOf("?");
			if (iPos > -1)
				strQuery = bannerURL.substring(iPos+1);

			popUpSml('/popups/registration_reminder/default.php?'+strQuery);
		}
	}

// Carl's function to get a nice unique number to append to graphic to stop cacaching on client
	function getTimeSerial(){
		var dtDate = new Date();
		return ("" + dtDate.getFullYear() + dtDate.getMonth() + dtDate.getHours() + dtDate.getMinutes() + dtDate.getSeconds());
	}

// Carl's Jvascript cookie functions, use to display a PIMs promo
	function ITMgetCookie(name) {
		var re = new RegExp(name + "=([^;]+)");
		var value = re.exec(document.cookie);
		return (value != null) ? unescape(value[1]) : null;
	}

	function ITMpopUpPIMPromo(target){
		window.open(target,"pimspromo","toolbar=no,location=no,directories=no,status  =no,scrollbars=no,menubar=no,resizable=no,copyhistory=no,width=310,height=320")
	}

	function ShowStudentDebtPromo() {
		var hwndWindow;
		hWndWindow = window.open("https://web.archive.org/web/20020807000205/http://www3.nusonline.co.uk/subsites/student_debt/default2.html", "debt", "width=380,height=280,status=yes,toolbar=no,menubar=no,scrollbars=no,resizable=no");
		if (hWndWindow.opener == null) hWndWindow.opener = self;
		return true;
	}


	function ITMsetCookie(name, value) {
		var today = new Date();
		var expiry = new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000); // once a day

		document.cookie=name + "=" + escape(value) + "; expires=" +  expiry.toGMTString();
	}
	function LeftPodMainSrc(target){
		if (username != 'public'){
			layer_src('MainContent',target);
		} else {
			popUpSml('/popups/registration_reminder/default.php');
		}
	}
	function popUpLoc(target){
		window.open(target,"nusonline","toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no,copyhistory=no,width=325,height=275")
	}

	function handleReturn (fld, evt) {
		if (document.layers) {
			if (evt.which == 13)
				fld.submit();
		}
		else if (document.all) {
			if (evt.keyCode == 13)
				fld.submit();
		}
	}

	function popUpWindowEx(target, width, height){
		if (allow(target)){
			//window.open(target,"nusonlineEx","toolbar=yes,location=yes,directories=no,status=yes,menubar=no,scrollbars=no,resizable=yes,copyhistory=no,width="+width+",height="+height)
			window.open(target,"nusonlineEx","toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=yes,copyhistory=no,width="+width+",height="+height)
		}
		else {
			popUpSml('/popups/registration_reminder/default.php');
		}
	}
// change to this #FF6600 for nuscolors - changeScrollbarColor('#FF6600')
	function changeScrollbarColor(C){
		if (document.all){
			document.body.style.scrollbarBaseColor = C
		}
	}
	function popUpWebMail(target){
		if (allow(target)){
			window.open(target,"nusonline","toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=yes,resizable=yes,copyhistory=no,width=780,height=600")
		}
		else {
			popUpSml('/popups/registration_reminder/default.php');
		}
	}
}

/*
     FILE ARCHIVED ON 00:02:05 Aug 07, 2002 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 21:59:59 Dec 07, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.468
  exclusion.robots: 0.048
  exclusion.robots.policy: 0.038
  esindex: 0.007
  cdx.remote: 20.659
  LoadShardBlock: 1607.001 (3)
  PetaboxLoader3.datanode: 207.375 (4)
  PetaboxLoader3.resolve: 257.319 (2)
  load_resource: 262.0
*/