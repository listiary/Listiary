class Options {
	
	// Wiki
	static ListiaryVersion = "0.0.2";
	static ListiaryVersionFull = "Listiary v 0.0.2";
	
	
	// JsonLoader Module
	static traceNamespacePopulation = false;
	static traceNamespaceFixation = false;
	static publicRootFilename = "softwares";
    static publicRootArticle = "softwares.rnode";
    static defaultMode = "public";
	


    // Do we load editor or a viewer
    static ShowEditor = true;

    // For censoring items by id
    static CensoredNamespaces = [
		//"radiowatch.more",
        //"radiowatch.dlists.onions",
        //"radiowatch.dlists.ameds",
        //"radiowatch.videowatch.ybtc",
        //"radiowatch.worldoflists.unsorted.sextoys",
        //"radiowatch.worldoflists.darkarts",
        //"radiowatch.personal"
	];

    // Whether we use a local JS file as source / payload
    static FetchLocal = false;

    static UseHeaderStripColors = true;
    static HeaderStripColors = Object.freeze({

        Public: "#99b3ff",
        Personal: "#00cc00",
        Private: "#ff66d9",
        Paid: "#ff3333",
        Normative: "#ffd633"
    });
}
