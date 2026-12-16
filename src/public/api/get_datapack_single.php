<?php

	// Presets
	error_reporting(E_ALL);
	ini_set('display_errors', 1);
	ini_set('display_startup_errors', 1);
	mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
	$trace = true; $log = "";


	// Set credentials
	require_once __DIR__ . "/../../config/database-config.php";
    $servername = DB_SERVER_PUBLIC;
    $username = DB_USERNAME_PUBLIC;
    $password = DB_PASSWORD_PUBLIC;
    $dbname = DB_NAME_PUBLIC;


	// Create connection
	$conn = mysqli_connect($servername, $username, $password, $dbname);


	// Check connection
	if (!$conn) 
	{
		die("Connection failed: " . mysqli_connect_error());
	}
	logParagraph("Connection established.");


	// Get raw POST data
	$json = file_get_contents('php://input');
	logLine("Raw POST data: $json");


	// Decode JSON to PHP array/object
	$data = json_decode($json, true);


	// Get 'filename' value
	if(!isset($data['article']) && !isset($data['filename']))
	{
		echo "Error : Not valid 'article' or 'filename' argument.";
		exit;
	}


	//Article-filename
	$filename = "";
	if(isset($data['filename']))
	{
		$filename = $data['filename'];
		logLine("Requesting filename parameter red from input - '$filename'.");
	}
	else
	{
		$article = $data['article'];
		logLine("Requesting article parameter red from input - '$article'");
		$article_safe = mysqli_real_escape_string($conn, $article);
		$sql = "SELECT `filename` FROM `housekeeping_itemid_filename` WHERE `item_id` = '$article_safe';";
		logParagraph("Executing SQL: $sql");
		$result = mysqli_query($conn, $sql);
		if (!$result)
		{
			http_response_code(500);
			echo "Database query failed: " . mysqli_error($conn);
			exit;
		}
		while ($row = mysqli_fetch_assoc($result))
		{
			$fn = $row["filename"];
			if(strlen($filename) < 1) $filename = $fn;
			else if(strpos($filename, ".") === 0 && strpos($fn, ".") !== 0) $filename = $fn;
			else if(strlen($fn) > strlen($filename)) $filename = $fn;  //fix that
			logLine("Got filename - our article's filename is - '$filename'.");
		}
	}
	if(trim($filename) == "")
	{
		echo "No valid filename provided or found in the DB.";
		mysqli_close($conn);
		exit;
	}


	// Now sanitize it for your query
	$filename_safe = mysqli_real_escape_string($conn, $filename);
	logLine("Our article's escaped filename is - '$filename_safe'");


	// Run query
	$sql = "SELECT `related_filename` FROM `housekeeping_filename_related` WHERE `filename` = '$filename_safe';";
	logParagraph("Executing SQL: $sql");
	$result = mysqli_query($conn, $sql);
	if (!$result)
	{
		http_response_code(500);
		echo "Database query failed: " . mysqli_error($conn);
		exit;
	}
	logLine("Got related files.");


	// Get related filenames from the query
	$files = [$filename_safe => true];
	while ($row = mysqli_fetch_assoc($result))
	{
		$fn = $row["related_filename"];
		$fn = mysqli_real_escape_string($conn, $fn);
		$files[$fn] = true;
		logLine("Related filename red - '$fn'.");
	}
	$files = array_keys($files);


	// Create comma-separated quoted list of file names
	$escaped_files = array_map(function($f) use ($conn) {
		return "'" . $f . "'";
	}, $files);
	$file_list = implode(",", $escaped_files);


	// Build and run query
	$sql = "SELECT `filename`, `content` FROM `compiled_documents` WHERE `filename` IN ($file_list);";
	logParagraph("Executing SQL: $sql");
	$result = mysqli_query($conn, $sql);


	// Check for error
	if (!$result) {
		http_response_code(500);
		echo "Query failed: " . mysqli_error($conn);
		exit;
	}

	// Fetch results
	$items = [];
	$first = null;
	while ($row = mysqli_fetch_assoc($result))
	{
		$item = json_decode($row['content']);
		if ($row['filename'] === $filename) $first = $item;
		else $items[] = $item;
	}
	if ($first !== null) array_unshift($items, $first);
	logLine("Got the files.");


	// Close connection
	mysqli_close($conn);
	logParagraph("Connection closed."); 


	// Output
	$response = [
		'name' => 'files',
		'items' => $items,
		'log' => $log
	];
	echo json_encode($response);
	


	// Logging
	function logLine(string $text): void {
		
		global $trace, $log;
		
		if(!$trace) return;
		if(strlen($log) > 0) $log .= "\n";
		$log .= $text;
	}
	function logParagraph(string $text): void {

		global $trace, $log;

		if (!$trace) return;

		if(strlen($log) > 0) $log .= "\n\n";
		$log .= $text;
	}