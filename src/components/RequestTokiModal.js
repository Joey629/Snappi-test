import React, { useEffect, useMemo, useState } from 'react';
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  FormGroup,
  TextInput,
  TextArea,
  Select,
  SelectOption,
  MenuToggle,
  Label,
  Flex,
  Icon,
  FormHelperText,
  HelperText,
  HelperTextItem,
  Dropdown,
  DropdownList,
  DropdownItem,
  SearchInput,
  Content,
  ContentVariants,
  Popover,
  Tooltip
} from '@patternfly/react-core';
import { CheckIcon, ExclamationCircleIcon } from '@patternfly/react-icons';
import {
  EDIT_MODAL_TIER_OPTIONS,
  REQUESTABLE_RONI_NAMES,
  TOKI_NAME_PATTERN,
  TOKI_NAME_FORMAT_ERROR,
  TOKI_NAME_DUPLICATE_ERROR
} from '../data/apiCredentialsModel';
import { QuestionCircleHelpTrigger } from './QuestionCircleHelpTrigger';

/**
 * Request a new Toki — same modal width as Edit Toki (`variant="small"`).
 * Tier stays disabled until a Roni is selected.
 */
const RequestTokiModal = ({ isOpen, onClose, onSubmit, existingTokiNames = [] }) => {
  const [roni, setRoni] = useState('');
  const [tier, setTier] = useState('');
  const [name, setName] = useState('');
  const [useCase, setUseCase] = useState('');
  const [roniSelectOpen, setRoniSelectOpen] = useState(false);
  const [roniSearchQuery, setRoniSearchQuery] = useState('');
  const [tierSelectOpen, setTierSelectOpen] = useState(false);

  const tierEnabled = Boolean(roni);

  useEffect(() => {
    if (isOpen) {
      setRoni('');
      setTier('');
      setName('');
      setUseCase('');
      setRoniSelectOpen(false);
      setRoniSearchQuery('');
      setTierSelectOpen(false);
    }
  }, [isOpen]);

  const filteredRoniNames = useMemo(() => {
    const q = roniSearchQuery.trim().toLowerCase();
    if (!q) return REQUESTABLE_RONI_NAMES;
    return REQUESTABLE_RONI_NAMES.filter((n) => n.toLowerCase().includes(q));
  }, [roniSearchQuery]);

  const existingNamesLower = useMemo(
    () =>
      new Set(
        existingTokiNames
          .map((n) => String(n ?? '').trim().toLowerCase())
          .filter((n) => n.length > 0)
      ),
    [existingTokiNames]
  );

  const trimmedTokiName = name.trim();
  /** @type {'format' | 'duplicate' | null} */
  const nameValidationError = useMemo(() => {
    if (!trimmedTokiName) return null;
    if (!TOKI_NAME_PATTERN.test(trimmedTokiName)) return 'format';
    if (existingNamesLower.has(trimmedTokiName.toLowerCase())) return 'duplicate';
    return null;
  }, [trimmedTokiName, existingNamesLower]);

  const handleRoniSelect = (_event, selection) => {
    setRoni(selection);
    setTier('');
    setRoniSelectOpen(false);
    setRoniSearchQuery('');
    setTierSelectOpen(false);
  };

  const handleRoniDropdownOpenChange = (open) => {
    setRoniSelectOpen(open);
    if (!open) {
      setRoniSearchQuery('');
    }
  };

  const handleTierSelect = (_event, selection) => {
    setTier(selection);
    setTierSelectOpen(false);
  };

  const handleRequest = () => {
    if (!roni || !tier) return;
    const trimmedName = name.trim();
    if (trimmedName) {
      if (!TOKI_NAME_PATTERN.test(trimmedName)) return;
      if (existingNamesLower.has(trimmedName.toLowerCase())) return;
    }
    const trimmedUseCase = useCase.trim();
    onSubmit({
      roni,
      tier,
      name: trimmedName || undefined,
      useCase: trimmedUseCase
    });
    onClose();
  };

  const selectedTierMeta = EDIT_MODAL_TIER_OPTIONS.find((o) => o.value === tier);

  const tierToggleDisplay = selectedTierMeta ? (
    <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapSm' }} flexWrap={{ default: 'wrap' }}>
      <Label variant="outline" isCompact>
        {tier}
      </Label>
      <span style={{ color: 'var(--pf-t--global--text--color--regular)' }}>{selectedTierMeta.description}</span>
    </Flex>
  ) : (
    'Select...'
  );

  const roniToggleDisplay = roni || 'Select...';

  const canRequest = Boolean(roni && tier && !nameValidationError);

  return (
    <Modal isOpen={isOpen} onClose={onClose} variant="small" aria-labelledby="request-toki-modal-title">
      <ModalHeader title="Request Toki" labelId="request-toki-modal-title" />
      <ModalBody>
        <Content
          component={ContentVariants.p}
          style={{ marginBottom: 'var(--pf-t--global--spacer--lg)', color: 'var(--pf-t--global--text--color--subtle)' }}
        >
          Provide details to request a new Toki for accessing Roni.
        </Content>
        <Form
          id="request-toki-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleRequest();
          }}
        >
          <FormGroup role="group" label="Roni" isRequired fieldId="request-toki-roni">
            <div style={{ width: '100%' }}>
              <Dropdown
                isOpen={roniSelectOpen}
                onOpenChange={handleRoniDropdownOpenChange}
                onSelect={(_e, value) => {
                  if (value) {
                    handleRoniSelect(_e, value);
                  }
                }}
                toggle={(toggleRef) => (
                  <MenuToggle
                    ref={toggleRef}
                    onClick={() => setRoniSelectOpen((prev) => !prev)}
                    isExpanded={roniSelectOpen}
                    variant="default"
                    id="request-toki-roni-toggle"
                    aria-label="Roni"
                    isFullWidth
                    isPlaceholder={!roni}
                  >
                    {roni ? (
                      <Tooltip content={roni}>
                        <span
                          tabIndex={0}
                          style={{
                            textAlign: 'start',
                            width: '100%',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: 'block'
                          }}
                        >
                          {roniToggleDisplay}
                        </span>
                      </Tooltip>
                    ) : (
                      <span
                        style={{
                          textAlign: 'start',
                          width: '100%',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: 'block'
                        }}
                      >
                        {roniToggleDisplay}
                      </span>
                    )}
                  </MenuToggle>
                )}
                isScrollable
                maxMenuHeight="16rem"
                shouldFocusFirstItemOnOpen={false}
              >
              <div
                style={{
                  padding: 'var(--pf-t--global--spacer--sm)',
                  borderBottom: '1px solid var(--pf-t--global--border--color--default)'
                }}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <SearchInput
                  id="request-toki-roni-search"
                  placeholder="Find by Roni"
                  value={roniSearchQuery}
                  onChange={(_e, v) => setRoniSearchQuery(v)}
                  onClear={() => setRoniSearchQuery('')}
                  aria-label="Find by Roni"
                  style={{ width: '100%' }}
                />
              </div>
              {filteredRoniNames.length > 0 ? (
                <DropdownList>
                  {filteredRoniNames.map((n) => (
                    <DropdownItem key={n} value={n}>
                      {n}
                    </DropdownItem>
                  ))}
                </DropdownList>
              ) : (
                <div
                  style={{
                    padding: 'var(--pf-t--global--spacer--md)',
                    maxWidth: '100%',
                    textAlign: 'center'
                  }}
                  onMouseDown={(e) => e.stopPropagation()}
                >
                  <p
                    style={{
                      margin: 0,
                      color: 'var(--pf-t--global--text--color--subtle)',
                      fontSize: 'var(--pf-t--global--font--size--body--default)'
                    }}
                  >
                    No results match your search.
                  </p>
                </div>
              )}
              </Dropdown>
            </div>
            {!roni ? (
              <FormHelperText>
                <HelperText>
                  <HelperTextItem>Select a Roni. Submit a separate request for each additional Roni.</HelperTextItem>
                </HelperText>
              </FormHelperText>
            ) : null}
          </FormGroup>

          <FormGroup
            role="group"
            label="Tier"
            isRequired
            fieldId="request-toki-tier"
            labelHelp={
              <Popover
                aria-label="Tier"
                headerContent="Tier"
                showClose
                closeBtnAriaLabel="Close"
                position="right"
                bodyContent={
                  <p style={{ margin: 0 }}>
                    A Tier is a set of rate limits defined within the PlanPolicy.
                  </p>
                }
              >
                <QuestionCircleHelpTrigger aria-label="More information about tier" />
              </Popover>
            }
          >
            <div style={{ width: '100%' }}>
              <Select
                id="request-toki-tier"
                isOpen={tierEnabled && tierSelectOpen}
                selected={tierEnabled ? tier || undefined : undefined}
                onSelect={handleTierSelect}
                onOpenChange={(open) => tierEnabled && setTierSelectOpen(open)}
                toggle={(toggleRef) => (
                  <MenuToggle
                    ref={toggleRef}
                    isDisabled={!tierEnabled}
                    onClick={() => tierEnabled && setTierSelectOpen((prev) => !prev)}
                    isExpanded={tierEnabled && tierSelectOpen}
                    variant="default"
                    id="request-toki-tier-toggle"
                    aria-label="Tier"
                    isFullWidth
                    isPlaceholder={!tierEnabled || !tier}
                  >
                    {tierEnabled ? (
                      <div
                        style={{
                          textAlign: 'start',
                          width: '100%',
                          minWidth: 0,
                          overflow: 'hidden'
                        }}
                      >
                        {tierToggleDisplay}
                      </div>
                    ) : (
                      <span style={{ display: 'block', textAlign: 'start', width: '100%' }}>
                        Select a Roni first...
                      </span>
                    )}
                  </MenuToggle>
                )}
              >
              {EDIT_MODAL_TIER_OPTIONS.map((opt) => (
                <SelectOption key={opt.value} value={opt.value}>
                  <Flex
                    justifyContent={{ default: 'justifyContentSpaceBetween' }}
                    alignItems={{ default: 'alignItemsCenter' }}
                    gap={{ default: 'gapMd' }}
                    style={{ width: '100%' }}
                  >
                    <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapSm' }} flexWrap={{ default: 'wrap' }}>
                      <Label variant="outline" isCompact>
                        {opt.value}
                      </Label>
                      <span style={{ color: 'var(--pf-t--global--text--color--regular)' }}>{opt.description}</span>
                    </Flex>
                    {tier === opt.value ? (
                      <Icon size="sm" status="info">
                        <CheckIcon />
                      </Icon>
                    ) : (
                      <span style={{ width: '1.25rem', flexShrink: 0 }} aria-hidden />
                    )}
                  </Flex>
                </SelectOption>
              ))}
              </Select>
            </div>
            {tierEnabled && !tier ? (
              <FormHelperText>
                <HelperText>
                  <HelperTextItem>
                    Select a tier to define the usage limits for this Toki.
                  </HelperTextItem>
                </HelperText>
              </FormHelperText>
            ) : null}
          </FormGroup>

          <FormGroup
            role="group"
            label="Toki name"
            fieldId="request-toki-name"
            validated={nameValidationError ? 'error' : 'default'}
          >
            <TextInput
              id="request-toki-name"
              value={name}
              onChange={(_e, v) => setName(v)}
              aria-label="Toki name"
              aria-invalid={nameValidationError ? true : undefined}
              validated={nameValidationError ? 'error' : 'default'}
              style={{ width: '100%' }}
            />
            {nameValidationError ? (
              <FormHelperText>
                <HelperText>
                  {nameValidationError === 'format' ? (
                    <HelperTextItem variant="error" icon={<ExclamationCircleIcon />}>
                      {TOKI_NAME_FORMAT_ERROR}
                    </HelperTextItem>
                  ) : (
                    <HelperTextItem variant="error" icon={<ExclamationCircleIcon />}>
                      {TOKI_NAME_DUPLICATE_ERROR}
                    </HelperTextItem>
                  )}
                </HelperText>
              </FormHelperText>
            ) : !trimmedTokiName ? (
              <FormHelperText>
                <HelperText>
                  <HelperTextItem>
                    A unique name to identify this Toki. If left blank, a name is automatically generated.
                  </HelperTextItem>
                </HelperText>
              </FormHelperText>
            ) : null}
          </FormGroup>

          <FormGroup role="group" label="Use case" fieldId="request-toki-use-case">
            <TextArea
              id="request-toki-use-case"
              value={useCase}
              onChange={(_e, v) => setUseCase(v)}
              aria-label="Use case"
              rows={3}
              resizeOrientation="both"
              style={{ width: '100%' }}
            />
            {!useCase.trim() ? (
              <FormHelperText>
                <HelperText>
                  <HelperTextItem>A brief description of how you intend to use this Toki.</HelperTextItem>
                </HelperText>
              </FormHelperText>
            ) : null}
          </FormGroup>
        </Form>
      </ModalBody>
      <ModalFooter>
        <Button key="request" variant="primary" type="submit" form="request-toki-form" isDisabled={!canRequest}>
          Request
        </Button>
        <Button key="cancel" variant="link" onClick={onClose}>
          Cancel
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default RequestTokiModal;
