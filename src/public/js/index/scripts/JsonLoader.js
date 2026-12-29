class JsonLoader {
	
	
	//main methods
	static async loadJson(mode = null, article = null) {

		if(mode == null) mode = Options.defaultMode;
		if(article == null) article = Options.publicRootArticle;
		
		var rjson = await this.#fetchJson(mode, article);
		if (!articleId) this.#setDefaultArticleId(rjson);
		this.#populateNamespaces(rjson);
		if (!namespaces[articleId]) this.#setDefaultArticleId(rjson);
		if (rjson.name == "files") this.#fixJson(rjson);

		DomPopulator.addLargeTree(articleId);
		//addOpsWidget(articleId);
	}
	static async reloadJson(mode = null, article = null) {
		
		if(mode == null) mode = Options.defaultMode;
		if(article == null) article = Options.publicRootArticle;

		var rjson = await this.#fetchJson(mode, article);
		this.#populateNamespaces(rjson);
		if (rjson.name == "files") this.#fixJson(rjson);
		articleId = article;

		DomPopulator.addLargeTree(articleId);
		//addOpsWidget(articleId);
	}





	//Fetch JSON from backend
	static async #fetchJson(mode, article = null) {

		var rjson = "";
		if(mode === "public")
		{
			if(Options.FetchLocal) rjson = JSON_PAYLOAD;
			else
			{
				var response = await this.#fetchPublic(article);
				
					//console.log("Status:", response.status);
					//console.log("Status Text:", response.statusText);
					//console.log("Headers:", [...response.headers.entries()]);
					//var text = await response.text();
					//console.log("Raw response:\n-----------------------\n" + text.trim() + "\n---------------------");
				
				//var text = await response.text(); console.log(text);
				rjson = await response.json();
			}
		}
		else if(mode === "personal")
		{
			var response = await fetch("/api/get_datapack_personal.php?username=" + userName);
			//rjson = await response.json();
			//console.log(JSON.stringify(json, null, 4));
		}
		else if(mode === "private")
		{
			var response = await fetch("/api/get_datapack_private.php?usercode=" + userName);
			var cyphertext = await response.text();
			console.log(cyphertext);

			var pass = window.prompt("Enter password:");
			if(pass == null || pass == "")
			{
				rjson = null;
				return;
			}
			//unlock password should be derived from the user name and "pass"
			//instead, we will skip the step and enter a ready password instead, for now.

			var jstring = await Decryptor.decrypt(cyphertext, pass);
			rjson = JSON.parse(jstring);
		}
		else if(mode === "normative")
		{
			var response = await fetch("/api/get_datapack_documentation.php");
			rjson = await response.json();
		}
		return rjson;
	}
	static async #fetchPublic(article = null) {

		if(article == null)
		{
			var filename = public_root_filename;
			var response = await fetch("/api/get_datapack_single.php",
			{
				method: "POST",
				headers:
				{
					"Content-Type": "application/json"
				},
				body: JSON.stringify({ filename })
			});

			//var text = await response.text();
			//console.log(text);
			//return "";
			return response;
		}
		else
		{
			var response = await fetch("/api/get_datapack_single.php",
			{
				method: "POST",
				headers:
				{
					"Content-Type": "application/json"
				},
				body: JSON.stringify({ article })
			});

			//var text = await response.text();
			//console.log(text);
			//return "";
			return response;
		}
	}
	static #setDefaultArticleId(rjson) {

		//this is something like 'rjson.items[0].id'
		if(!rjson.name && rjson.items && rjson.items.length > 0 && rjson.items[0].name == "branch")
		{
			articleId = rjson.items[0].id;
		}
		//this is something like 'rjson.file[0].items[0].id'
		else if (rjson.name == "files")
		{
			articleId = rjson.items[0].items[0].id;
		}
		else
		{
			console.log("ERROR : Could not set articleId");
		}
	}
	
	
	//This section takes a JSON payload and populates the items in the 'namespaces' Array
	//This array stores all the items the wiki has loaded in the browser.
	static #populateNamespaces(rjson) {

		//log
		if(Options.traceNamespacePopulation) console.log('Starting namespaces array population.');
		if(Options.traceNamespacePopulation) console.log(this.#stringifyJsonSafely(rjson, 2));

		//if the json is null - we have an error
		if(!rjson) {
			console.log('FATAL: JSON is null');
			return;
		}
		
		//if the json has no items property - we have an error
		if(!rjson.items) {
			console.log('FATAL: Malformed JSON - no items property');
			return;
		}
		
		//if the json has no items - we have an error
		if(rjson.items.length < 1) {
			console.log('FATAL: No files in JSON');
			return;
		}

		//rjson either does not have a name and first item is a branch so it is one file,
		//or it has a name and it is 'files' - it is multiple files packed in a single payload
		if(!rjson.name && rjson.items[0].name == "branch")
		{
			if(Options.traceNamespacePopulation) console.log('rjson is a file');
			for(let j = 0; j < rjson.items.length; j++)
			{
				var root = rjson.items[j];
				if (root.name == "branch") this.#populateNamespaces_Production(root);
				else if (root.name == "leaf") this.#populateNamespaces_Item(root);
				else console.log('FATAL: Unknown item.name! What is "' + root.name + '"?');
			}
		}
		else if(rjson.name == "files")
		{
			if(Options.traceNamespacePopulation) console.log('rjson is multiple (' + rjson.items.length + ') files.');
			for(let i = 0; i < rjson.items.length; i++)
			//for(let i = rjson.items.length - 1; i > -1; i--)
			{
				var file = rjson.items[i];
				for(let j = 0; j < file.items.length; j++)
				{
					var root = file.items[j];
					if (root.name == "branch") this.#populateNamespaces_Production(root);
					else if (root.name == "leaf") this.#populateNamespaces_Item(root);
					else console.log('FATAL: Unknown item.name! What is "' + root.name + '"?');
				}
			}
		}
		else
		{
			console.log('FATAL: Unknown rjson.name! What is "' + rjson.name + '"?');
		}

		//log
		if(Options.traceNamespacePopulation) console.log(this.#logNamespacesArray() + "\n\n");
	}
	static #populateNamespaces_Production(item, parentItem = null) {

		namespaces[item.id] = item;
		if(parentItem != null) item.parentItem = parentItem;
		for (var i = 0; i < item.items.length; i++) {

			if (item.items[i].name == "branch") this.#populateNamespaces_Production(item.items[i], item);
			else if (item.items[i].name == "leaf") this.#populateNamespaces_Item(item.items[i], item);
			else console.log('FATAL: Unknown item.name! What is "' + item.name + '"?');
		}
	}
	static #populateNamespaces_Item(item, parentItem = null) {

		if(!namespaces[item.id]) namespaces[item.id] = item;
		if(parentItem != null) item.parentItem = parentItem;
	}


	//Logging methods - transform a structure to a loggable string
	static #logNamespacesArray() {

		var log = "";
		var logarr = [];
		var namelength = 0, parentidlength = 0, idlength = 0;
		for (let item of Object.values(namespaces))
		{
			var logitem = {};

			//get name of the item
			if (item.name == "leaf") logitem.name = "leaf";
			else if (item.name == "branch") logitem.name = "branch";
			if (item.name.length > namelength) namelength = item.name.length;

			//set the parent id
			if (item.parentItem != null) logitem.parentid = item.parentItem.id;
			else logitem.parentid = "--";
			if (logitem.parentid.length > parentidlength) parentidlength = logitem.parentid.length;

			//set the id
			if (item.id) logitem.id = item.id;
			else logitem.id = "--";
			if (logitem.id.length > idlength) idlength = logitem.id.length;
			
			//set the text
			logitem.text = item.text;

			//add to the array
			logarr.push(logitem);
		}

		namelength += 15;
		parentidlength += 18;
		idlength += 13;

		for (let logitem of logarr)
		{
			let line = ("name:" + logitem.name).padEnd(namelength, " ");
			line += ("parent:" + logitem.parentid).padEnd(parentidlength, " ");
			line += ("id:" + logitem.id).padEnd(idlength, " ");
			line += logitem.text;

			if (log != "") log += "\n";
			log += line;
		}

		return log;
	}
	static #stringifyJsonSafely(value, space = 2) {
 
		const seen = new WeakSet();
		return JSON.stringify(
			value,
			(key, val) => {
				if (typeof val === "object" && val !== null) {
				if (seen.has(val)) return "[Circular]";
				seen.add(val);
			}
			return val;
		},
		space
	  );
	}

	
	//Fix the parrents after fetching multiple files
	//so that they fit together
	static #fixJson(rjson) {

		if (!rjson.name || rjson.name != "files") return;

		//iterate to all file roots - those are the ones without parentItem
		for (const [key, item] of Object.entries(namespaces)) {

			if (item.parentItem) continue;
			var root = item;
			for(let i = 0; i < root.items.length; i++)
			{
				var id = root.items[i].id;
				if(!namespaces[id]) continue;
				namespaces[id].parentItem = root;

				if(namespaces[id].name != "branch") continue;
				root.items[i] = this.#fixjsonBranch(namespaces[id]);
			}
		}

		//console.log(namespaces);

		//set json object - only one left with no parent item.
		json = null;
		for (const [key, item] of Object.entries(namespaces)) {

			if (item.parentItem) continue;
			json = item;
		}
		
		if(Options.traceNamespaceFixation) console.log(this.#logNamespacesArray() + "\n\n");
	}
	static #fixjsonBranch(item) {

		for(let i = 0; i < item.items.length; i++)
		{
			var id = item.items[i].id;
			if(!namespaces[id]) continue;
			namespaces[id].parentItem = item;

			if(namespaces[id].name != "branch") continue;
			item.items[i] = this.#fixjsonBranch(namespaces[id], item);
		}
		return item;
	}
}
