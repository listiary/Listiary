<?php

	// Initialize the session
	session_start();

	$text = "Log in/Sign up";
	$url = "/m.login.php?domain=public";
	if(isset($_GET['article']) == true) $url .= "&article=" . $_GET['article'];
	$username = "";

	//hardcoded for now. Should be calculated
	//from session values in the future, when we have
	//more than just 1 test user
	$usercode = "94fd9ec55ffd";

	// Check if the user is logged in, otherwise redirect to login page
	if(isset($_SESSION["loggedin"]) && $_SESSION["loggedin"] === true)
	{
		$text = $_SESSION["username"];//"My profile";
		$url = "/user.php";
		$username = $_SESSION['username'];
	}

	//echo '<script>alert("' . $username . '")</script>';
	
	
	//get configurations for the page
	require_once __DIR__ . "/../config/config.php";
		$custom_donate_url = CUSTOM_DONATE_URL;
		$forums_url = FORUMS_URL;
		$library_url = GITHUB_LISTIARY_LIBRARY_URL;
		$docs_url = GITHUB_LISTIARY_DOCUMENTATION_URL;
		$gh_url = GITHUB_LISTIARY_ORGANIZATION_URL;
	$add_mode_links = INDEXPAGE_DESKTOP_ADD_MODE_LINKS;
	$add_contact_link = INDEXPAGE_DESKTOP_ADD_CONTACT_US_LINK;
	$add_report_bug_link = INDEXPAGE_DESKTOP_ADD_REPORT_BUG_LINK;
	$add_forums_link = INDEXPAGE_DESKTOP_ADD_FORUMS_LINK;
	$add_tos_link = INDEXPAGE_DESKTOP_ADD_TOS_LINK;
	$add_pp_link = INDEXPAGE_DESKTOP_ADD_PP_LINK;
	$add_lib_link = INDEXPAGE_DESKTOP_ADD_LIBRARY_LINK;
	$add_docs_link = INDEXPAGE_DESKTOP_ADD_DOCS_LINK;
	$add_gh_link = INDEXPAGE_DESKTOP_ADD_GITHUB_LINK;
	$add_donate_link = INDEXPAGE_DESKTOP_ADD_DONATE_LINK;
	$is_donate_link_custom = INDEXPAGE_DESKTOP_IS_DONATE_LINK_CUSTOM;
?>

<!DOCTYPE html>
<html lang="en">
<head>
	<meta name="robots" content="noindex">
	<meta name="description" content="Created by Describe Compiler v0.9.2">
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1.0">
	<meta name="author" content="Demon of reason">
	<link rel="stylesheet" type="text/css" href="/css/index.css" />
	<title>Softwares</title>
</head>
<body style="height:100%;">

	<!-- The hamburger menu -->
	<div id="sidenav" >

		<!-- This is the menu 'X' button -->
		<a href="javascript: DomManipulator.closeNav();" class="closebtn"
		style="position: absolute; top: 0; right: 0; font-size: 36px; margin-right: 10px;
		padding: 8px; text-decoration: none; color: #818181; display: block; transition: 0.3s;">
			<svg xmlns='http://www.w3.org/2000/svg' width='25' height='25' style='margin-top:14px;' viewBox='0 0 25 25'>
				<path d='M0,0 L16,16' stroke='#818181' stroke-width='2' fill='none'/>
				<path d='M0,16 L16,0' stroke='#818181' stroke-width='2' fill='none'/>
			</svg>
		</a>
		
		<!-- This is the menu '🡠' button -->
		<a id="menuArrow" href="javascript: DomManipulator.showNextMenu();" class="closebtn" style="
		position: absolute; top: 0; right: 20; font-size: 25px;
		padding: 8px; text-decoration: none; color: #818181; display: inline; transition: 0.3s;
		padding-left: 30px;
		padding-top: 12px;">
			<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" style="margin-top:9px;" viewBox="0 0 25 25">
				<path d="M1,9 L10,0" stroke="#818181" stroke-width="2" fill="none"/>
				<path d="M1,9 L19,9" stroke="#818181" stroke-width="2" fill="none"/>
				<path d="M0,9 L1,9" stroke="#818181" stroke-width="1" fill="none"/>
				<path d="M1,9 L10,18" stroke="#818181" stroke-width="2" fill="none"/>
			</svg>
		</a>



		<!-- MenuMain -->
		<a id="userlink" href="<?php echo $url; ?>" class="MenuMain"><?php echo $text; ?></a>
		<!-- <a href="javascript:void(0);">Settings</a> -->
		<?php
		if($add_mode_links)
		{
			echo "<a id='modelink_personal' href='javascript:personalClick(\"$username\");' class='MenuMain'>public mode</a>";
			echo "<a id='modelink_private' href='javascript:privateClick(\"$usercode\");' style='display:none;' class='MenuMain'>personal mode</a>";
			echo "<a id='modelink_normative' href='javascript:normativeClick();' style='display:none;' class='MenuMain'>private mode</a>";
			echo "<a id='modelink_public' href='javascript:publicClick();' style='display:none;' class='MenuMain'>normative mode</a>";
		}
		?>
		<hr id="MenuMainMiddleAnchor" style="margin: 22px;" class="MenuMain"/>
		<a href="#" target="_blank" class="MenuMain">New tab here</a>
		<a href="/index.php" class="MenuMain">Wiki Index</a>
		<a href="/usersindex.php" class="MenuMain">Users Index</a>
		<a href="/about.php" target="_blank" class="MenuMain">About</a>
		<?php if($add_contact_link) { echo "<a href='/contact.php' class='MenuMain'>Contact us</a>"; } ?>
		<?php if($add_report_bug_link) { echo "<a href='/report-bug.php' class='MenuMain'>Report a bug</a>"; } ?>
		<?php if($add_forums_link) { echo "<a href='$forums_url' target='_blank' class='MenuMain'>Forums</a>"; } ?>
		<?php if($add_donate_link) {
			if($is_donate_link_custom) { echo "<a href='$custom_donate_url' target='_blank' class='MenuMain'>Donate</a>"; }
			else { echo "<a href='/donate.php' target='_blank' class='MenuMain'>Donate</a>"; }
		} ?>
		<br class="MenuMain">
		<hr id="MenuMainBottomAnchor" style="margin: 22px;" class="MenuMain"/>
		<?php if($add_tos_link) { echo "<a href='/terms-of-service.php' target='_blank' class='MenuMain'>Terms of Use</a>"; } ?>
		<?php if($add_pp_link) { echo "<a href='/privacy-policy.php' target='_blank' class='MenuMain'>Privacy Policy</a>"; } ?>
		<?php if($add_lib_link) { echo "<a href='$library_url' target='_blank' class='MenuMain'>Describe Library</a>"; } ?>
		<?php if($add_docs_link) { echo "<a href='$docs_url' target='_blank' class='MenuMain'>Listiary Docs</a>"; } ?>
		<?php if($add_gh_link) { echo "<a href='$gh_url' target='_blank' class='MenuMain'>Listiary Repos</a>"; } ?>


		<div style="position: absolute; bottom: 50; left: 0; right: 0; background-color: #ccc; margin-top: 30px; display: flex; justify-content: center; align-items: center; gap: 10px;">
		<a id="Menu_StyleSwitcher" style="padding: 8px;" class="MenuMain">
			<img src="/img/text-align-right-bold-gray.png" style="background-color: #818181; border: 3px solid #ccc; border-radius: 60px; width: 30px; height: 30px; padding: 3px;">
		</a>
		<a id="Menu_LangSwitcher" style="padding: 8px;" class="MenuMain">
			<img src="/img/translate-bold-gray.png" style="background-color: #818181; border: 3px solid #ccc; border-radius: 60px; width: 30px; height: 30px; padding: 3px;">
		</a>
		</div>



		<!-- MenuNext -->
		<br id="MenuNextTopAnchor" class="MenuNext"/>
		<a style="display: none;" href="javascript:DomManipulator.showHighlightersMenu();" class="MenuNext">
			<img src="/img/pencil-simple-line-bold.png" style="margin-top:2px; margin-bottom: 10px; width:24px; height:24px; vertical-align: text-top;" />
			<span style="padding-left:10px;">Highlighters</span>
		</a>
		<a style="display: none;" href="javascript:DomManipulator.showSortersMenu();" class="MenuNext">
			<img src="/img/sort-ascending-bold.png" style="margin-top:2px; margin-bottom: 10px; width:24px; height:24px; vertical-align: text-top;" />
			<span style="padding-left:10px;">Sorters</span>
		</a>
		<a style="display: none;" href="javascript:DomManipulator.showCopiersMenu();" class="MenuNext">
			<img src="/img/copy-bold.png" style="margin-top:2px; margin-bottom: 10px; width:24px; height:24px; vertical-align: text-top;" />
			<span style="padding-left:10px;">Copiers</span>
		</a>
		<a style="display: none;" href="javascript:DomManipulator.showPickersMenu();" class="MenuNext">
			<img src="/img/arrow-fat-down-bold.png" style="margin-top:2px; margin-bottom: 10px; width:24px; height:24px; vertical-align: text-top;" />
			<span style="padding-left:10px;">Pickers</span>
		</a>
		<a style="display: none;" href="javascript:DomManipulator.showViewersMenu();" class="MenuNext">
			<img src="/img/eye-bold.png" style="margin-top:2px; margin-bottom: 10px; width:24px; height:24px; vertical-align: text-top;" />
			<span style="padding-left:10px;">Viewers</span>
		</a>
		<a style="display: none;" href="javascript:DomManipulator.showFiltersMenu();" class="MenuNext">
			<img src="/img/funnel-bold.png" style="margin-top:2px; margin-bottom: 10px; width:24px; height:24px; vertical-align: text-top;" />
			<span style="padding-left:10px;">Filters</span>
		</a>
		<a style="display: none;" href="javascript:DomManipulator.showLanguagesMenu();" class="MenuNext">
			<img src="/img/translate-bold.png" style="margin-top:2px; margin-bottom: 10px; width:24px; height:24px; vertical-align: text-top;" />
			<span style="padding-left:10px;">Languages</span>
		</a>
		<a style="display: none;" href="javascript:DomManipulator.showPluginsMenu();" class="MenuNext">
			<img src="/img/dots-three-circle-bold.png" style="margin-top:2px; margin-bottom: 10px; width:24px; height:24px; vertical-align: text-top;" />
			<span style="padding-left:10px;">Plugins</span>
		</a>
		<hr id="MenuNextMiddleAnchor" style="margin: 32px; display: none;" class="MenuNext" />
		<hr id="MenuNextBottomAnchor" style="margin: 32px; display: none;" class="MenuNext" />


		<!-- MenuHighlighters -->
		<br id="MenuHighlightersTopAnchor" class="MenuHighlighters"/>
		<hr id="MenuHighlightersMiddleAnchor" style="margin: 32px; display: none;" class="MenuHighlighters"/>
		<hr id="MenuHighlightersBottomAnchor" style="margin: 32px; display: none;" class="MenuHighlighters"/>

		<!-- MenuSorters -->
		<br id="MenuSortersTopAnchor" class="MenuSorters" />
		<hr id="MenuSortersMiddleAnchor" style="margin: 32px; display: none;" class="MenuSorters" />
		<hr id="MenuSortersBottomAnchor" style="margin: 32px; display: none;" class="MenuSorters" />

		<!-- MenuCopiers -->
		<br id="MenuCopiersTopAnchor" class="MenuCopiers" />
		<hr id="MenuCopiersMiddleAnchor" style="margin: 32px; display: none;" class="MenuCopiers" />
		<hr id="MenuCopiersBottomAnchor" style="margin: 32px; display: none;" class="MenuCopiers" />
		
		<!-- MenuPlugins -->
		<br id="MenuPluginsTopAnchor" class="MenuPlugins" />
		<hr id="MenuPluginsMiddleAnchor" style="margin: 32px; display: none;" class="MenuPlugins" />
		<hr id="MenuPluginsBottomAnchor" style="margin: 32px; display: none;" class="MenuPlugins" />

		<!-- MenuPickers -->
		<br id="MenuPickersTopAnchor" class="MenuPickers" />
		<hr id="MenuPickersMiddleAnchor" style="margin: 32px; display: none;" class="MenuPickers" />
		<hr id="MenuPickersBottomAnchor" style="margin: 32px; display: none;" class="MenuPickers" />

		<!-- MenuViewers -->
		<br id="MenuViewersTopAnchor" class="MenuViewers" />
		<hr id="MenuViewersMiddleAnchor" style="margin: 32px; display: none;" class="MenuViewers" />
		<hr id="MenuViewersBottomAnchor" style="margin: 32px; display: none;" class="MenuViewers" />
		
		<!-- MenuFilters -->
		<br id="MenuFiltersTopAnchor" class="MenuFilters" />
		<hr id="MenuFiltersMiddleAnchor" style="margin: 32px; display: none;" class="MenuFilters" />
		<hr id="MenuFiltersBottomAnchor" style="margin: 32px; display: none;" class="MenuFilters" />
	
		<!-- MenuDroppers -->
		<!-- <br id="MenuDroppersTopAnchor" class="MenuDroppers" /> -->
		<!-- <hr id="MenuDroppersMiddleAnchor" style="margin: 32px; display: none;" class="MenuDroppers" /> -->
		<!-- <hr id="MenuDroppersBottomAnchor" style="margin: 32px; display: none;" class="MenuDroppers" /> -->

		<!-- MenuExpanders -->
		<!-- <br id="MenuExpandersTopAnchor" class="MenuExpanders" /> -->
		<!-- <hr id="MenuExpandersMiddleAnchor" style="margin: 32px; display: none;" class="MenuExpanders" /> -->
		<!-- <hr id="MenuExpandersBottomAnchor" style="margin: 32px; display: none;" class="MenuExpanders" /> -->
		
	</div>

	<!-- Triggers -->
	<!-- <img id="history-trigger" src='/img/clock.png' />
	<!-- <img id="bookmark-trigger" src='/img/star.png' />
	<!-- <img id="translate-trigger" src='/img/translate.png' />
	<!-- <img id="talkpage-trigger" src='/img/chat-text.png' /> -->
	<span id="sidenav-trigger" onclick="DomManipulator.openNav();">&#9776;</span>

	<!-- Main page skeleton -->
	<table id="skeleton">
		<tbody>
			<tr>
				<td colspan="10" id="LargeTopContainer"></td>
			</tr>
			<tr>
				<td colspan="10" id="LargeContainer"></td>
			</tr>
			<tr style="max-height: 60px; height: 60px;">				
				<td id="BottomToolbar" colspan="10" style="text-align: center; padding: 10px; padding-bottom: 20px; padding-top: 20px; background-color: #fff; display: none;">
					<img id="BottomToolbarScrollButton" src="/img/arrow-line-up-thin.png" style="border: 1px solid black; border-radius: 40px; background-color: #ccc; padding:4px; height: 30px; width: 30px; cursor: pointer; margin: 7px;" onclick="javascript:DomManipulator.scrollToTop();" />
					<img id="BottomToolbarEditButton" src="/img/code-thin.png" style="border: 1px solid black; border-radius: 40px; background-color: #ccc; padding:4px; height: 30px; width: 30px; cursor: pointer; margin: 7px;"/>
					<img id="BottomToolbarBackButton" src="/img/arrow-elbow-up-left-thin.png" style="border: 1px solid black; border-radius: 40px; background-color: #ccc; padding:4px; height: 30px; width: 30px; cursor: pointer; margin: 7px;" onclick="javascript:DomManipulator.navigateBreadcrumbBack();" />
				</td>
			</tr>
		</tbody>
	</table>
	
	
	<!-- Scripts -->
	<script type="text/javascript" src="/js/index/scripts/Options.js"></script>
	
	<!-- plugins -->
	<script type="text/javascript" src="/js/index/plugins/plugin-base.js"></script>
	<script type="text/javascript" src="/js/index/plugins/stream-player.js"></script>
	<script type="text/javascript" src="/js/index/plugins/soundcloud-player.js"></script>
	<script type="text/javascript" src="https://w.soundcloud.com/player/api.js"></script>
	<script type="text/javascript" src="/js/index/plugins/local-loader.js"></script>
	<script type="text/javascript" src="/sources/payload.js"></script>

	<!-- tooling -->
	<script type="text/javascript" src="/js/index/tools/tool-managers.js"></script>
	<script type="text/javascript" src="/js/index/tools/tool-bases.js"></script>
	<script type="text/javascript" src="/js/index/tools/common-funcs.js"></script>
	<script type="text/javascript" src="/js/index/tools/common-tools.js"></script>
	<script type="text/javascript" src="/js/index/tools/add-tools.js"></script>

	<!-- other scripts -->
	<script type="text/javascript" src="/lib/mobile-detector/mobile-detector.js"></script>
	<script type="text/javascript" src="/lib/main-tree/main-tree.js"></script>
	<script type="text/javascript" src="/lib/crypto-js/crypto-js.min.js"></script>
	<!-- https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.0.0/crypto-js.min.js -->

	<!-- main scripts -->
	<script type="text/javascript" src="/js/index/scripts/DomManipulator.js"></script>
	<script type="text/javascript" src="/js/index/scripts/DomPopulator.js"></script>
	<script type="text/javascript" src="/js/index/scripts/Redirector.js"></script>
	<script type="text/javascript" src="/js/index/scripts/Decryptor.js"></script>
	<script type="text/javascript" src="/js/index/scripts/JsonLoader.js"></script>
	<script type="text/javascript" src="/js/index/scripts/scripts.js"></script>
</body>
</html>
