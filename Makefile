SHELL := /bin/bash
.SHELLFLAGS := -eu -o pipefail -c
.DEFAULT_GOAL := help
MAKEFLAGS += --warn-undefined-variables --no-builtin-rules

PY    ?= python3
PORT  ?= 8000
SRC   := src
ROADMAP := docs/roadmap.md
DATA  := src/data/curriculum.json
BUILDER := scripts/build_curriculum.py
LOG   := memory/progress.md

.PHONY: help sync check serve open status log clean all lint-design design-pull pages test-unit test-ui
.PHONY: _guard-roadmap

help: ## List targets
	@awk 'BEGIN{FS=":.*## "} /^[a-zA-Z_-]+:.*## /{printf "  \033[36m%-10s\033[0m %s\n",$$1,$$2}' $(MAKEFILE_LIST)

all: sync check ## Regenerate data and verify

_guard-roadmap:
	@test -f $(ROADMAP) || { echo "missing $(ROADMAP)"; exit 1; }

sync: _guard-roadmap ## Roadmap -> curriculum.json + module READMEs
	$(PY) $(BUILDER)

check: sync ## Fail if generated files differ from committed (stale data)
	@git diff --quiet -- $(DATA) curriculum || { echo "generated files stale: commit them"; exit 1; }
	@echo ok

serve: ## Serve site at http://localhost:$(PORT)
	$(PY) -m http.server -d $(SRC) $(PORT)

open: ## Open site in browser (macOS)
	open http://localhost:$(PORT)

status: ## Git status + last progress entry
	@git status -sb
	@tail -n 8 $(LOG)

log: ## Append session stub: make log MIN=30 MOD=0.1 NEXT="..."
	@printf '\n- %s | %s min | module %s | next: %s\n' "$$(date +%F)" "$(MIN)" "$(MOD)" "$(NEXT)" >> $(LOG)
	@tail -n 2 $(LOG)

lint-design: ## Validate hosted design inputs
	@test -f $(SRC)/index.html && test -f $(SRC)/phases.html && test -f $(SRC)/workspace.html && test -f $(SRC)/calendar.html && test -f $(SRC)/reminders.html
	@test -f $(SRC)/stitch-data.js && test -f $(SRC)/tokens.css
	@echo design inputs ok

design-pull: ## Reminder: re-pull Stitch screens via MCP into design/stitch/
	@echo "Ask the agent: pull Stitch project 7481467917044057695 into design/stitch/ and docs/DESIGN.md"

pages: lint-design ## Build GitLab Pages artifact locally into public/
	rm -rf public && mkdir public && cp -r $(SRC)/. public/

test-unit: agent-validate ## Run static and state contract tests
	$(PY) -m unittest discover -s tests -v

test-ui: ## Run Playwright browser smoke tests against local site
	$(PY) scripts/ui_smoke.py

clean: ## Remove caches
	find . -name __pycache__ -type d -prune -exec rm -rf {} +
	rm -rf public


.PHONY: start bootcamp start-bootcamp bootcamp-sync bootcamp-check
BOOTCAMP_PORT ?= 8080
TASK ?=
AGENT ?=
.PHONY: agent-validate agent-brief agent-ack agent-check

agent-validate: ## Validate request records
	$(PY) scripts/agent_pipeline.py validate

agent-brief: ## Deliver instructions and task: TASK=REQ-003 AGENT=name
	$(PY) scripts/agent_pipeline.py brief --task "$(TASK)" --agent "$(AGENT)"

agent-ack: ## Acknowledge the delivered brief after reading
	$(PY) scripts/agent_pipeline.py ack --task "$(TASK)" --agent "$(AGENT)"

agent-check: ## Require a current acknowledgment before work or handoff
	$(PY) scripts/agent_pipeline.py check --task "$(TASK)" --agent "$(AGENT)"
start: ## Use with make start bootcamp
	@:

bootcamp: ## Serve the bootcamp navigator locally
	@echo "Bootcamp: http://127.0.0.1:$(BOOTCAMP_PORT)/bootcamp.html"
	$(PY) -m http.server --bind 127.0.0.1 --directory $(SRC) $(BOOTCAMP_PORT)

start-bootcamp: bootcamp ## Serve the bootcamp navigator

bootcamp-sync: ## Refresh the bootcamp roadmap appendix and visual map
	$(PY) scripts/sync_bootcamp_roadmap.py
	$(PY) scripts/build_bootcamp_map.py

bootcamp-check: ## Check the bootcamp roadmap appendix and visual map
	$(PY) scripts/sync_bootcamp_roadmap.py --check
	$(PY) scripts/build_bootcamp_map.py --check
