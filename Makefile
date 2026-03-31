.PHONY: help

# Display general help about this command.
help:
	@echo ""
	@echo "The following commands are available:"
	@echo ""
	@echo "    make unit-test        : Run the unit tests"
	@echo ""
	@echo "    make lint        : Check for style errors"
	@echo ""


.PHONY: test
unit-test:
	@docker build . --target test

.PHONY: lint
lint:
	@docker build . --target lint
