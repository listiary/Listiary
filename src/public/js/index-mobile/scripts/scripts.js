//import DomPopulator from './DomPopulator.js';



		// Toggle list styles
		const el = document.getElementById('Menu_StyleSwitcher');
		const elimg = el.getElementsByTagName("img")[0];
		let listStyle = "links";
		el.addEventListener('click', function (e) {

			e.preventDefault();               // stop navigation
			if(listStyle == "links")
			{
				listStyle = "multiline";
				mainTree.overlapType = "multiline";
				elimg.src = "/img/dots-three-outline-vertical-bold-gray.png";   //dots-three-bold-gray
				DomPopulator.addLargeTree(articleId);
			}
			else if(listStyle == "multiline")
			{
				listStyle = "dots";
				mainTree.overlapType = "dots";
				elimg.src = "/img/arrows-out-line-horizontal-bold-gray.png";
				DomPopulator.addLargeTree(articleId);
			}
			else if(listStyle == "dots")
			{
				listStyle = "basic";
				mainTree.overlapType = "basic";
				elimg.src = "/img/arrows-out-line-vertical-bold-gray.png";
				DomPopulator.addLargeTree(articleId);
			}
			else if(listStyle == "basic")
			{
				listStyle = "expand";
				 elimg.src = "/img/link-simple-bold-gray.png";
			}
			else if(listStyle == "expand")
			{
				listStyle = "links";
				mainTree.overlapType = "links";
				elimg.src = "/img/text-align-right-bold-gray.png";  //text-align-right-bold-gray
				DomPopulator.addLargeTree(articleId);
			}
		});


var media, mode, articleId, userName;
var json = {}, namespaces = {};						// original JSON and 'Namespace.Full.Name - item' map

loadPage();

//add event listener for back
window.addEventListener("popstate", (event) =>
{
	console.log("Navigating to: " + window.location.href);
	loadPage();
});



function loadPage() {

	//get media and redirect if needed
	media = mobileDetector.getMedia();
	//if(media != "mobile" && media != "small") showPC();

	//get url
	var url_string = window.location.href;
	var url = new URL(url_string);

	//get mode from url parameter if available
	var domain = url.searchParams.get("domain");
	if (domain != null) mode = domain;
	else mode = "public";

	//get article from url parameter if available
	articleId = url.searchParams.get("article");

	//set userName to null as we don't know it yet
	var userName = document.getElementById("userlink").innerText;
	if (userName && userName == "") userName = null;
	if (userName.toLowerCase().includes("log in")) userName = null;

	//load lists
	if(mode == "public" || mode == "normative")
	{
		JsonLoader.loadJson(mode, articleId);
	}
	else if(mode == "personal")
	{
		if(!userName || userName == null)
		{
			var param = "?domain=personal";
			if(articleId && articleId != null && articleId.length > 0) param += "&article=" + articleId;
			window.location.href = "https://development.worldinlists.net/session/m.login.php" + param;
		}
		else
		{
			JsonLoader.loadJson(mode, articleId);
		}
	}
	else if(mode == "private")
	{
		if(!userName || userName == null)
		{
			var param = "?domain=private";
			if(articleId && articleId != null && articleId.length > 0) param += "&article=" + articleId;
			window.location.href = "https://development.worldinlists.net/session/m.login.php" + param;
		}
		else
		{
			JsonLoader.loadJson(mode, articleId);
		}
	}
	
	
	if(Options.UseHeaderStripColors)
	{
		DomManipulator.colorHeaderPlus2(Options.HeaderStripColors.Public);
		mainTree.Color = Options.HeaderStripColors.Public;
	}
}
