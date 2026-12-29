BUGFIX:
We have messed some variable naming when refactoring, 
causing the `JsonLoader.loadJson(mode = null, article = null)` 
and `JsonLoader.reloadJson(mode = null, article = null)` main methods to fail when looking for a default article and default mode.
It has been fixed, properly renaming the options to `Options.defaultMode` and `Options.publicRootArticle`.

BUGFIX:
Viewer was not opening correctly, again, because we forgot to use the keyword 'this' - `this.showViewer` in Redirector.

FEATURE:
Implemented some customization for the index module pages - namely `index.php` and `m.index.php`.
The wiki config now contains boolean and string values that can be used to facilitate that customization.
Also, links themselves have been revisited

FEATURE:
We need some kind of a footer, so I have enabled the footer buttons to be visible by default in the mobile index page - `m.index.php`,
regardless of the length of the article, unlike previously, they were visible only when the article exceeded
the screen length by some number of pixels - 200px e.g.

REFACTOR:
Eliminated some needless complexity by having separate script files for the mobile version and desktop version
of the Index pages - namely `index.php` and `m.index.php`. Reorganized and renamed script files.

REFACTOR:
Reorganized and renamed the script files for the Code Viewer module.