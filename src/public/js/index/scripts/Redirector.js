class Redirector {

	//Redirects
	static async showEditor(articleName, itemId) {

		if(Options.ShowEditor == false) this.showViewer(articleName, itemId);
		else
		{
			if(mode == "public" || mode == "normative")
			{
				window.location.href = "/m.editor.php?article="
					+ articleName + "&domain=" + mode + "&itemid=" + itemId;
			}
			else if(mode == "personal")
			{
				window.location.href = "/m.editor.php?article="
					+ articleName + "&domain=" + mode + "&username=" + user;
			}
			else if(mode == "private")
			{
				console.log("Editing not implemented for private mode");
			}
			else
			{
				console.log("Editing not implemented for this mode");
			}
		}
	}
	static async showViewer(articleName, itemId) {

		if(mode == "public" || mode == "normative")
		{
			window.location.href = "/m.codeviewer.php?article="
				+ articleName + "&domain=" + mode + "&itemid=" + itemId;
		}
		else if(mode == "personal")
		{
			window.location.href = "/m.codeviewer.php?article="
				+ articleName + "&domain=" + mode + "&username=" + user;
		}
		else if(mode == "private")
		{
			console.log("Editing not implemented for private mode");
		}
		else
		{
			console.log("Editing not implemented for this mode");
		}
	}
	static async showPC(articleName = "") {

		if(articleName == null || articleName == "")
		{
			if(mode != undefined) window.location.href = "/index.php?domain=" + mode;
			else window.location.href = "/index.php?domain=public";
		}
		else
		{
			window.location.href = "/index.php?article=" 
				+ articleName + "&domain=" + mode;
		}		
	}
	static async showMobile(articleName = "") {

		if(articleName == null || articleName == "")
		{
			if(mode != undefined) window.location.href = "/m.index.php?domain=" + mode;
			else window.location.href = "/m.index.php?domain=public";
		}
		else
		{
			window.location.href = "/m.index.php?article="
				+ articleName + "&domain=" + mode;
		}
	}
}
