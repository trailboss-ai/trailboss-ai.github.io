# The site reads the docs and the logo from the public trailboss repo, a sibling checkout by default.
# Needs Node (npm ci once).

TRAILBOSS_REPO ?= ../trailboss
export TRAILBOSS_REPO

.PHONY: serve build
serve:   ## live-reloading dev server
	npx astro dev
build:   ## the static site, in dist/
	npx astro build
