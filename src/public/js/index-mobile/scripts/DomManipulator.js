class DomManipulator {

	// Page
	static navigateBreadcrumbBack() {

		const breadcrumbs = Array.from(document.querySelectorAll("#LargeTopContainer .breadcrumbmain"));
		const visibleBreadcrumbs = breadcrumbs.filter(el => getComputedStyle(el).display !== "none");

		if (visibleBreadcrumbs.length > 0) {
			visibleBreadcrumbs[visibleBreadcrumbs.length - 1].click();
		}
	}
	static scrollToTop() {

	  const scrollDuration = 600; // duration of the animation in milliseconds
	  const scrollInterval = 16; // approximate frame interval (60 FPS)
	  const totalScrollDistance = window.scrollY;
	  const scrollStep = totalScrollDistance / (scrollDuration / scrollInterval);

	  const interval = setInterval(() => {
		if (window.scrollY > 0) {
		  window.scrollBy(0, -scrollStep); // move up by scroll step
		} else {
		  clearInterval(interval); // stop when the scroll reaches the top
		}
	  }, scrollInterval);
	}
	static cleanPage() {									// remove all content from containers

		var largeTopContainer = document.getElementById("LargeTopContainer");
		if(largeTopContainer != null) largeTopContainer.innerHTML = "";

		var largeContainer = document.getElementById("LargeContainer");
		if(largeContainer != null) largeContainer.innerHTML = "";
	}
	static colorElements() {								// debug method - color skeleton elements in different colors

		document.getElementById("TopContainer").style.backgroundColor = "red";
		document.getElementById("SmallContainer").style.backgroundColor = "green";
		document.getElementById("LargeContainer").style.backgroundColor = "blue";
	}
	static colorHeader(color) {								// color header bar at 60%

		document.getElementById("LargeTopContainer").style.background =
			"linear-gradient(to bottom, " + color + " 60%, transparent 60%)";
	}
	static colorHeaderPlus2(color) {						// color header bar at 60% + 2 px

		document.getElementById("LargeTopContainer").style.background =
			"linear-gradient(to bottom, " + color + " 0%, " + color + " calc(60% + 1px), transparent calc(60% + 2px))";
	}



	// Highlighting
	static highlight_DataElements(color = 'gray') {

		document.querySelectorAll('.treedata').forEach(element =>
		{
			element.style.backgroundColor = color;
		});
	}
	static highlight_Text(element, color = 'yellow') {

		element.style.backgroundImage = "linear-gradient(to right, " + color + " 50%, " + color + " 50%)";
		element.style.backgroundSize = "100% 60%"; // Controls thickness
		element.style.backgroundPosition = "0 85%"; // Moves it below text
		element.style.backgroundRepeat = "no-repeat";
	}
	static highlight_TextPop(element, color = 'yellow') {

		// Mouse enter: apply highlight
		element.addEventListener("mouseenter", () => {
			element.style.backgroundImage = `linear-gradient(to right, ${color} 50%, ${color} 50%)`;
			element.style.backgroundSize = "100% 60%"; // Highlight thickness
			element.style.backgroundPosition = "0 85%"; // Position below text
			element.style.backgroundRepeat = "no-repeat";
		});

		// Mouse leave: remove highlight
		element.addEventListener("mouseleave", () => {
			element.style.backgroundImage = "none"; // Remove highlight
		});

		// Mouse click: blink the highlight
		element.addEventListener("click", () => {

			// Remove the highlight briefly
			element.style.backgroundImage = "none";

			// Add the highlight back after 500ms (you can adjust this time)
			setTimeout(() => {
				element.style.backgroundImage = `linear-gradient(to right, ${color} 50%, ${color} 50%)`;
				element.style.backgroundSize = "100% 60%";
				element.style.backgroundPosition = "0 85%";
				element.style.backgroundRepeat = "no-repeat";
			}, 150);  // 150ms delay (adjustable)
		});
	}
	static highlight_TextPop_WithEvents(element, color = 'yellow') {

		// Create event handler functions
		const mouseEnterHandler = () => {
			element.style.backgroundImage = `linear-gradient(to right, ${color} 50%, ${color} 50%)`;
			element.style.backgroundSize = "100% 60%"; // Highlight thickness
			element.style.backgroundPosition = "0 85%"; // Position below text
			element.style.backgroundRepeat = "no-repeat";
		};

		const mouseLeaveHandler = () => {
			element.style.backgroundImage = "none"; // Remove highlight
		};

		const clickHandler = () => {
			element.style.backgroundImage = "none";  // Remove the highlight briefly
			setTimeout(() => {
				element.style.backgroundImage = `linear-gradient(to right, ${color} 50%, ${color} 50%)`;
				element.style.backgroundSize = "100% 60%";
				element.style.backgroundPosition = "0 85%";
				element.style.backgroundRepeat = "no-repeat";
			}, 150);  // 150ms delay
		};

		// Add event listeners
		element.addEventListener("mouseenter", mouseEnterHandler);
		element.addEventListener("mouseleave", mouseLeaveHandler);
		element.addEventListener("click", clickHandler);

		// To remove the event listeners when necessary:
		element.removeEventListeners = () => {
			element.removeEventListener("mouseenter", mouseEnterHandler);
			element.removeEventListener("mouseleave", mouseLeaveHandler);
			element.removeEventListener("click", clickHandler);
		};
	}
	static highlight_TextFadeTopBottom(element, color = 'yellow') {

		element.style.backgroundImage = `linear-gradient(to right, ${color} 50%, ${color} 50%)`;
		element.style.backgroundSize = "100% 0%"; // Start with no highlight
		element.style.backgroundPosition = "0 85%"; // Below text
		element.style.backgroundRepeat = "no-repeat";
		element.style.transition = "background-size 0.3s ease-in-out"; // Smooth animation

		element.addEventListener("mouseenter", () => {
			element.style.backgroundSize = "100% 60%"; // Expand highlight
		});

		element.addEventListener("mouseleave", () => {
			element.style.backgroundSize = "100% 0%"; // Shrink highlight
		});
	}
	static highlight_TextFadeMiddle(element, color = 'yellow') {

		// Initial setup
		element.style.position = "relative";
		element.style.backgroundImage = `linear-gradient(to right, ${color} 50%, ${color} 50%)`;
		element.style.backgroundRepeat = "no-repeat";
		element.style.transition = "background-size 0.3s ease-in-out, background-position 0.3s ease-in-out";
		element.style.backgroundSize = "0% 60%";   // Start with no width
		element.style.backgroundPosition = "0 85%";  // Anchored on left

		element.addEventListener("mouseenter", () => {
			// Grow the highlight from left to right
			element.style.backgroundPosition = "0 85%";  // Anchor on left
			element.style.backgroundSize = "100% 60%";     // Expand to full width
		});

		element.addEventListener("mouseleave", () => {
			// First, shift the highlight so its right edge is anchored
			element.style.backgroundPosition = "100% 85%";
			// Then, shrink its width back to 0%
			// (A short delay can help ensure the position change is registered before the size transition starts.)
			setTimeout(() => {
				element.style.backgroundSize = "0% 60%";
			}, 10);
		});
	}
	static highlightPermanent_TextPop_WithEvents(element, color = 'yellow') {

		// Create event handler functions
		element.style.backgroundImage = `linear-gradient(to right, ${color} 50%, ${color} 50%)`;
		element.style.backgroundSize = "100% 60%"; // Highlight thickness
		element.style.backgroundPosition = "0 85%"; // Position below text
		element.style.backgroundRepeat = "no-repeat";

		const mouseLeaveHandler = () => {
			element.style.backgroundImage = "none"; // Remove highlight
		};

		const clickHandler = () => {
			element.style.backgroundImage = "none";  // Remove the highlight briefly
			setTimeout(() => {
				element.style.backgroundImage = `linear-gradient(to right, ${color} 50%, ${color} 50%)`;
				element.style.backgroundSize = "100% 60%";
				element.style.backgroundPosition = "0 85%";
				element.style.backgroundRepeat = "no-repeat";
			}, 150);  // 150ms delay
		};

		// Add event listeners
		element.addEventListener("click", clickHandler);

		// To remove the event listeners when necessary:
		element.removeEventListeners = () => {
			element.removeEventListener("click", clickHandler);
		};
	}
	static highlightPicked(element, bgcolor = 'black', color = 'white') {

		//arrow
		// element.style.color = color;
		// element.style.backgroundColor = bgcolor;
		// element.style.paddingLeft = "15px";
		// element.style.paddingRight = "10px";
		// element.style.clipPath = "polygon(100% 100%, 15px 100%, 0% 50%, 15px 0%, 100% 0%)";

		//two arrows
		element.style.color = color;
		element.style.backgroundColor = bgcolor;
		element.style.paddingLeft = "30px";
		element.style.paddingRight = "10px";
		element.style.clipPath = "polygon(100% 100%, 30px 100%, 20px 50%, 10px 100%, 0% 100%, 0% 0%, 10px 0%, 20px 50%, 30px 0%, 100% 0%)";

		//simple
		// element.style.color = color;
		// element.style.backgroundColor = bgcolor;
	}
	static unhighlight_Text(element) {

		element.style.backgroundImage = "";
		element.style.backgroundSize = "";
		element.style.backgroundPosition = "";
		element.style.backgroundRepeat = "";
	}



	// Generic Hide / Unhide
	static hideUnhide_ByClass(className) {					// hide or unhide elements with a given class name

		var els = document.getElementsByClassName(className);
		for(var i=0; i < els.length; i++)
		{
			if (els[i].style.display == "none")
			{
				els[i].style.display = "block";
			}
			else
			{
				els[i].style.display = "none";
			}
		}
	}
	static hideUnhide_ById(id) {							// hide or unhide element with a given ID

		var el = document.getElementById(id);
		if(el && el.style)
		{
			if (el.style.display == "none")
			{
				el.style.display = "block";
			}
			else
			{
				el.style.display = "none";
			}
		}
	}
	static hide_ById(id) {									// hide element with a given ID

		var el = document.getElementById(id);
		if (el && el.style && el.style.display != "none")
		{
			el.style.display = "none";
		}
	}
	static unhide_ById(id) {								// unhide element with a given ID

		var el = document.getElementById(id);
		if (el && el.style && el.style.display == "none")
		{
			el.style.display = "block";
		}
	}



	// Navs
	static openNav() {										// open sidenav

		document.getElementById("sidenav").style.display = "block";
		document.getElementById("sidenav-trigger").style.display = "none";
		document.getElementById("sidenav").style.width = "250px";
	}
	static closeNav() {										// close sidenav

		document.getElementById("sidenav").style.display = "none";
		document.getElementById("sidenav-trigger").style.display = "block";
		document.getElementById("sidenav").style.width = "0";
	}
	static showMainMenu() {

		this.#setMenuArrowLeft(this.showNextMenu);
		this.#showMenu("MenuMain");

		//ToolUsageHistory.removeTools();

		if (mode == "public")
		{
			this.hide_ById("modelink_private");
			this.hide_ById("modelink_normative");
			this.hide_ById("modelink_public");
		}
		else if (mode == "personal")
		{
			this.hide_ById("modelink_personal");
			this.hide_ById("modelink_normative");
			this.hide_ById("modelink_public");
		}
		else if (mode == "private")
		{
			this.hide_ById("modelink_personal");
			this.hide_ById("modelink_private");
			this.hide_ById("modelink_public");
		}
		else if (mode == "normative")
		{
			this.hide_ById("modelink_personal");
			this.hide_ById("modelink_private");
			this.hide_ById("modelink_normative");
		}
	}
	static showNextMenu() {

		this.#setMenuArrowRight(this.showMainMenu);
		ToolManager.DrawTools("MenuNextMiddleAnchor", "MenuNext");
		this.#showMenu("MenuNext");

		this.hide_ById("MenuNextTopAnchor");
		this.hide_ById("MenuNextBottomAnchor");
	}
	static showCopiersMenu() {

		this.#setMenuArrowRight(this.showNextMenu);
		ToolManager.DrawTools("MenuCopiersMiddleAnchor", "MenuCopiers");
		this.#showMenu("MenuCopiers");

		this.hide_ById("MenuCopiersBottomAnchor");
	}
	static showViewersMenu() {

		this.#setMenuArrowRight(this.showNextMenu);
		ToolManager.DrawTools("MenuViewersBottomAnchor", "MenuViewers");
		this.#showMenu("MenuViewers");

		//ToolUsageHistory.addTools();
	}
	static showSortersMenu() {

		this.#setMenuArrowRight(this.showNextMenu);
		ToolManager.DrawTools("MenuSortersBottomAnchor", "MenuSorters");
		this.#showMenu("MenuSorters");
	}
	static showFiltersMenu() {

		this.#setMenuArrowRight(this.showNextMenu);
		ToolManager.DrawTools("MenuFiltersMiddleAnchor", "MenuFilters");
		this.#showMenu("MenuFilters");

		this.hide_ById("MenuFiltersBottomAnchor");
	}
	static showPickersMenu() {

		this.#setMenuArrowRight(this.showNextMenu);
		ToolManager.DrawTools("MenuPickersMiddleAnchor", "MenuPickers");
		this.#showMenu("MenuPickers");

		this.hide_ById("MenuPickersBottomAnchor");
	}
	static showHighlightersMenu() {

		this.#setMenuArrowRight(this.showNextMenu);
		this.#showMenu("MenuHighlighters");

		//ToolUsageHistory.addTools();
		this.hide_ById("MenuHighlightersBottomAnchor");
	}
	static showPluginsMenu() {

		this.#setMenuArrowRight(this.showNextMenu);
		this.#showMenu("MenuPlugins");

		//ToolUsageHistory.addTools();
		this.hide_ById("MenuPluginsBottomAnchor");
	}




	// SVG Icons
	static #CloseSvgText = "<svg xmlns='http://www.w3.org/2000/svg' width='25' height='25' style='margin-top:14px;' viewBox='0 0 25 25'><path d='M0,0 L16,16' stroke='#818181' stroke-width='2' fill='none'/><path d='M0,16 L16,0' stroke='#818181' stroke-width='2' fill='none'/></svg>"; //That is SVG 'X'
	static #RightArrowSvgText = "<svg xmlns='http://www.w3.org/2000/svg' width='25' height='25' style='margin-top:9px;' viewBox='0 0 25 25'><path d='M18,9 L9,0' stroke='#818181' stroke-width='2' fill='none'/><path d='M18,9 L0,9' stroke='#818181' stroke-width='2' fill='none'/><path d='M18,9 L19,9' stroke='#818181' stroke-width='1' fill='none'/><path d='M18,9 L9,18' stroke='#818181' stroke-width='2' fill='none'/></svg>"; //That is SVG '🡢'
	static #LeftArrowSvgText = "<svg xmlns='http://www.w3.org/2000/svg' width='25' height='25' style='margin-top:9px;' viewBox='0 0 25 25'><path d='M1,9 L10,0' stroke='#818181' stroke-width='2' fill='none'/><path d='M1,9 L19,9' stroke='#818181' stroke-width='2' fill='none'/><path d='M0,9 L1,9' stroke='#818181' stroke-width='1' fill='none'/><path d='M1,9 L10,18' stroke='#818181' stroke-width='2' fill='none'/></svg>"; //That SVG is '🡠'
	static #setMenuArrowLeft(showFunction) {
		const arr = document.getElementById("menuArrow");
		if (!arr) return;

		const fName = showFunction.name;
		arr.setAttribute('href', `javascript:DomManipulator.${fName}();`);
		arr.innerHTML = this.#LeftArrowSvgText;
	}
	static #setMenuArrowRight(showFunction) {
		const arr = document.getElementById("menuArrow");
		if (!arr) return;

		const fName = showFunction.name;
		arr.setAttribute('href', `javascript:DomManipulator.${fName}();`);
		arr.innerHTML = this.#RightArrowSvgText;
	}


	// Show menus
	static #menuNames = [
		"MenuMain", "MenuNext", "MenuCopiers",
		"MenuViewers", "MenuSorters", "MenuFilters",
		"MenuPickers", "MenuHighlighters", "MenuPlugins"];
	static #showMenu(menuName) {

		if(this.#menuNames.includes(menuName) == false) return;

		var editLinks = document.getElementsByClassName(menuName);
		for(var i = 0; i < editLinks.length; i++)
		{
			if(editLinks[i].tagName == "BR") editLinks[i].style.display = "inline";
			else editLinks[i].style.display = "block";
		}

		this.#menuNames.forEach(name => {

			if(name == menuName) return;
			editLinks = document.getElementsByClassName(name);
			for(var i = 0; i < editLinks.length; i++) editLinks[i].style.display = "none";
		});

		//hack
		LocalFileLoader.UnSelect();
		StreamPlayer.UnSelect();
	}
}
