import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  Page,
  PageSection,
  PageSidebar,
  PageSidebarBody,
  Nav,
  NavItem,
  NavList,
  Masthead,
  MastheadToggle,
  MastheadContent,
  PageToggleButton,
  Button,
  Flex,
  FlexItem,
  Title
} from '@patternfly/react-core';
import {
  BarsIcon,
  CogIcon,
  BellIcon,
  ThIcon,
} from '@patternfly/react-icons';
import { FaQuestionCircleRegular } from './components/FaQuestionCircleRegular';

import GatewaysPage from './components/GatewaysPage';
import RoutesPage from './components/RoutesPage';
import GatewayDetailsPage from './components/GatewayDetailsPage';
import CreateGatewayPage from './components/CreateGatewayPage';
import CreateHTTPRoutePage from './components/CreateHTTPRoutePage';
import MCPServerTemplatePage from './components/MCPServerTemplatePage';
import MCPServerConfigPage from './components/MCPServerConfigPage';
import MCPServerDiscoveryPage from './components/MCPServerDiscoveryPage';
import MCPServerTestConnectionPage from './components/MCPServerTestConnectionPage';
import MCPServerLogsPage from './components/MCPServerLogsPage';
import TokiApprovalPage from './components/TokiApprovalPage';
import ObservabilityPage from './components/ObservabilityPage';
import RoniDetailsPage from './components/RoniDetailsPage';
import MyTokiPage from './components/MyTokiPage';
import TotoPage from './components/TotoPage';
import TokiDetailPage from './components/TokiDetailPage';
import RevealTokiModal from './components/RevealTokiModal';
import EditTokiModal from './components/EditTokiModal';
import DeleteTokiModal from './components/DeleteTokiModal';
import RequestTokiModal from './components/RequestTokiModal';
import RequestTokiSuccessToast from './components/RequestTokiSuccessToast';
import TokiUpdatedToast from './components/TokiUpdatedToast';
import TokiDeletedToast from './components/TokiDeletedToast';
import {
  buildCredentialsData,
  DEMO_CURRENT_USER_OWNER,
  DEMO_TABLE_USER_NAMES,
  REQUESTED_TIME_DISPLAY
} from './data/apiCredentialsModel';

const App = () => {
  const [isNavOpen, setIsNavOpen] = useState(true);
  const [activeItem, setActiveItem] = useState('toto');
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isAppsDropdownOpen, setIsAppsDropdownOpen] = useState(false);
  const [isGatewayDetailsOpen, setIsGatewayDetailsOpen] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState(null);
  const [isCreateGatewayOpen, setIsCreateGatewayOpen] = useState(false);
  const [isCreateHTTPRouteOpen, setIsCreateHTTPRouteOpen] = useState(false);
  const [isCreateHTTPRouteFromRoutes, setIsCreateHTTPRouteFromRoutes] = useState(false);
  const [mcpServerPageType, setMcpServerPageType] = useState(null); // 'template', 'config', 'discovery'
  const [mcpServerAction, setMcpServerAction] = useState(null); // 'test-connection', 'view-logs'
  const [selectedMCPServer, setSelectedMCPServer] = useState(null);
  const [selectedRoniProduct, setSelectedRoniProduct] = useState(null); // Roni name when viewing product details from Toki approval / My Toki link
  /** Where Roni product details was opened from (drives Request Toki modal + toast routing). */
  const [productDetailSource, setProductDetailSource] = useState(null); // 'approval-list' | 'my-toki'
  const [selectedTokiRow, setSelectedTokiRow] = useState(null); // credential row when opening API key details (Active / Pending / Rejected)
  const [revealedTokiIds, setRevealedTokiIds] = useState(() => new Set());
  const [revealModalRowId, setRevealModalRowId] = useState(null);
  const [credentialsList, setCredentialsList] = useState(() => buildCredentialsData());
  const credentialNamesForRequestModal = useMemo(
    () => credentialsList.map((c) => c.name),
    [credentialsList]
  );
  const [editCredentialId, setEditCredentialId] = useState(null);
  const [deleteCredentialId, setDeleteCredentialId] = useState(null);
  const [requestTokiOpen, setRequestTokiOpen] = useState(false);
  const [requestKeySuccessToast, setRequestKeySuccessToast] = useState(null);
  const [editKeySuccessToast, setEditKeySuccessToast] = useState(null);
  const [deleteKeySuccessToast, setDeleteKeySuccessToast] = useState(null);
  /** After closing API key detail opened from catalog API keys tab, reopen API details on API keys tab. */
  const [resumeApiDetailsKeysTab, setResumeApiDetailsKeysTab] = useState(false);
  /** Inline success on API key details after Request API key from that page (no nav away). */
  const [keyDetailRequestSuccessAlert, setKeyDetailRequestSuccessAlert] = useState(false);
  const requestModalOpenedFromKeyDetailRef = useRef(false);
  /** True when request modal opened from API catalog → API key detail (rejected); success uses toast + View details → new key. */
  const requestModalFromCatalogKeyDetailRef = useRef(false);
  /** True when opened from API catalog → API product details (keys tab), not key detail; View details stays in catalog. */
  const requestModalFromCatalogApiDetailsRef = useRef(false);
  /** True when opened from API key approval → API product details; success toast returns here. */
  const requestModalFromApprovalRef = useRef(false);

  const editingCredential = editCredentialId ? credentialsList.find((c) => c.id === editCredentialId) : null;
  const deletingCredential = deleteCredentialId ? credentialsList.find((c) => c.id === deleteCredentialId) : null;

  const handleEditApiKeySave = (id, { name, tier, useCase }) => {
    let roniName = '';
    let updatesSummary = '';
    setCredentialsList((prev) => {
      const prevRow = prev.find((r) => r.id === id);
      if (prevRow) {
        roniName = prevRow.roni;
        const lines = [];
        if (prevRow.name !== name) lines.push(`Toki name updated to "${name}".`);
        if (prevRow.tier !== tier) lines.push(`Tier updated to ${tier}.`);
        const prevUc = (prevRow.useCase || '').trim();
        const nextUc = (useCase || '').trim();
        if (prevUc !== nextUc) {
          lines.push(nextUc || 'Use case cleared.');
        }
        updatesSummary =
          lines.length > 0 ? lines.join(' ') : 'Changes saved. The Toki is pending approval.';
      }
      return prev.map((r) => (r.id === id ? { ...r, name, tier, useCase, status: 'Pending' } : r));
    });
    setSelectedTokiRow((prev) =>
      prev && prev.id === id ? { ...prev, name, tier, useCase, status: 'Pending' } : prev
    );
    setRequestKeySuccessToast(null);
    setDeleteKeySuccessToast(null);
    setEditKeySuccessToast({
      roni: roniName,
      tokiName: name,
      updates: updatesSummary,
      credentialId: id
    });
  };

  const openRequestTokiModal = useCallback(() => {
    setRequestKeySuccessToast(null);
    setEditKeySuccessToast(null);
    setDeleteKeySuccessToast(null);
    setRequestTokiOpen(true);
  }, []);

  /** My Toki list — Request Toki (clear modal source refs so success toast targets My Toki). */
  const openRequestFromMyKeysList = useCallback(() => {
    requestModalOpenedFromKeyDetailRef.current = false;
    requestModalFromCatalogKeyDetailRef.current = false;
    requestModalFromCatalogApiDetailsRef.current = false;
    requestModalFromApprovalRef.current = false;
    openRequestTokiModal();
  }, [openRequestTokiModal]);

  /** From rejected Toki details (My Toki): open request modal on current page; inline success alert after submit. */
  const openRequestModalFromKeyDetail = useCallback(() => {
    requestModalOpenedFromKeyDetailRef.current = true;
    requestModalFromCatalogKeyDetailRef.current = false;
    requestModalFromCatalogApiDetailsRef.current = false;
    requestModalFromApprovalRef.current = false;
    openRequestTokiModal();
  }, [openRequestTokiModal]);

  /** From rejected Toki in catalog context: toast + navigate on View details. */
  const openRequestModalFromCatalogKeyDetail = useCallback(() => {
    requestModalOpenedFromKeyDetailRef.current = true;
    requestModalFromCatalogKeyDetailRef.current = true;
    requestModalFromCatalogApiDetailsRef.current = false;
    requestModalFromApprovalRef.current = false;
    openRequestTokiModal();
  }, [openRequestTokiModal]);

  /** From Roni product details (Toki tab / Request Toki); View details opens new row under same Roni. */
  const openRequestModalFromCatalogApiDetails = useCallback(() => {
    requestModalOpenedFromKeyDetailRef.current = false;
    requestModalFromCatalogKeyDetailRef.current = false;
    requestModalFromCatalogApiDetailsRef.current = true;
    requestModalFromApprovalRef.current = false;
    openRequestTokiModal();
  }, [openRequestTokiModal]);

  /** From Toki approval flow → Roni product details (Request Toki). */
  const openRequestModalFromApproval = useCallback(() => {
    requestModalOpenedFromKeyDetailRef.current = false;
    requestModalFromCatalogKeyDetailRef.current = false;
    requestModalFromCatalogApiDetailsRef.current = false;
    requestModalFromApprovalRef.current = true;
    openRequestTokiModal();
  }, [openRequestTokiModal]);

  const closeRequestTokiModal = useCallback(() => {
    requestModalOpenedFromKeyDetailRef.current = false;
    requestModalFromCatalogKeyDetailRef.current = false;
    requestModalFromCatalogApiDetailsRef.current = false;
    requestModalFromApprovalRef.current = false;
    setRequestTokiOpen(false);
  }, []);

  const handleRequestTokiSubmit = ({ roni: roniName, tier, name, useCase }) => {
    const id = `cred-${Date.now()}`;
    let createdName = '';
    setCredentialsList((prev) => {
      createdName = (name && name.trim()) || `Toki-${prev.length + 1}`;
      return [
        {
          id,
          name: createdName,
          user: DEMO_TABLE_USER_NAMES[prev.length % DEMO_TABLE_USER_NAMES.length],
          owner: DEMO_CURRENT_USER_OWNER,
          roni: roniName,
          status: 'Pending',
          tier,
          tokiRevealState: 'empty',
          requestedTime: REQUESTED_TIME_DISPLAY,
          useCase: useCase || ''
        },
        ...prev
      ];
    });
    setEditKeySuccessToast(null);
    setDeleteKeySuccessToast(null);
    const fromKeyDetail = requestModalOpenedFromKeyDetailRef.current;
    const fromCatalogKeyDetail = requestModalFromCatalogKeyDetailRef.current;
    const fromCatalogApiDetails = requestModalFromCatalogApiDetailsRef.current;
    const fromApprovalDetail = requestModalFromApprovalRef.current;
    requestModalOpenedFromKeyDetailRef.current = false;
    requestModalFromCatalogKeyDetailRef.current = false;
    requestModalFromCatalogApiDetailsRef.current = false;
    requestModalFromApprovalRef.current = false;
    if (fromKeyDetail) {
      if (fromCatalogKeyDetail) {
        setKeyDetailRequestSuccessAlert(false);
        setRequestKeySuccessToast({
          roni: roniName,
          tokiName: createdName,
          credentialId: id,
          viewDetailsTarget: 'catalog'
        });
      } else {
        setRequestKeySuccessToast(null);
        setKeyDetailRequestSuccessAlert(true);
      }
    } else if (fromCatalogApiDetails) {
      setKeyDetailRequestSuccessAlert(false);
      setRequestKeySuccessToast({
        roni: roniName,
        tokiName: createdName,
        credentialId: id,
        viewDetailsTarget: 'catalog'
      });
    } else if (fromApprovalDetail) {
      setKeyDetailRequestSuccessAlert(false);
      setRequestKeySuccessToast({
        roni: roniName,
        tokiName: createdName,
        credentialId: id,
        viewDetailsTarget: 'approval'
      });
    } else {
      setRequestKeySuccessToast({
        roni: roniName,
        tokiName: createdName,
        credentialId: id,
        viewDetailsTarget: 'my-keys'
      });
    }
  };

  const dismissRequestKeyToast = useCallback(() => setRequestKeySuccessToast(null), []);

  const handleRequestSuccessViewDetails = useCallback(() => {
    if (!requestKeySuccessToast?.credentialId) return;
    const id = requestKeySuccessToast.credentialId;
    const row = credentialsList.find((c) => c.id === id);
    const target = requestKeySuccessToast.viewDetailsTarget;
    setRequestKeySuccessToast(null);
    if (!row) return;
    if (target === 'approval') {
      setActiveItem('toki-approval');
      setSelectedRoniProduct(row.roni);
      setSelectedTokiRow(null);
      return;
    }
    const openKeyInApprovalContext =
      target === 'catalog' ||
      (target !== 'my-keys' &&
        activeItem === 'toki-approval' &&
        selectedRoniProduct &&
        row.roni === selectedRoniProduct);
    if (target === 'my-keys') {
      setActiveItem('my-toki');
      setSelectedRoniProduct(null);
      setSelectedTokiRow(row);
    } else if (openKeyInApprovalContext) {
      setActiveItem('toki-approval');
      setSelectedRoniProduct(row.roni);
      setSelectedTokiRow(row);
    } else {
      setActiveItem('my-toki');
      setSelectedRoniProduct(null);
      setSelectedTokiRow(row);
    }
  }, [requestKeySuccessToast, credentialsList, activeItem, selectedRoniProduct]);

  const dismissEditKeyToast = useCallback(() => setEditKeySuccessToast(null), []);

  const handleEditSuccessViewDetails = useCallback(() => {
    if (!editKeySuccessToast?.credentialId) return;
    const id = editKeySuccessToast.credentialId;
    const row = credentialsList.find((c) => c.id === id);
    setEditKeySuccessToast(null);
    if (!row) return;
    setSelectedTokiRow(row);
    if (activeItem === 'toki-approval' && selectedRoniProduct && row.roni === selectedRoniProduct) {
      return;
    }
    setActiveItem('my-toki');
    setSelectedRoniProduct(null);
  }, [editKeySuccessToast, credentialsList, activeItem, selectedRoniProduct]);

  const dismissDeleteKeyToast = useCallback(() => setDeleteKeySuccessToast(null), []);

  const consumeResumeApiDetailsKeysTab = useCallback(() => setResumeApiDetailsKeysTab(false), []);

  const handleDeleteApiKeyConfirm = (id) => {
    const row = credentialsList.find((c) => c.id === id);
    const roniName = row?.roni ?? '';
    const deletedTokiName = row?.name ?? '';

    setCredentialsList((prev) => prev.filter((r) => r.id !== id));
    setSelectedTokiRow((prev) => (prev?.id === id ? null : prev));
    setRevealedTokiIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    setRevealModalRowId((current) => (current === id ? null : current));
    setEditCredentialId((current) => (current === id ? null : current));
    setDeleteCredentialId(null);

    setRequestKeySuccessToast(null);
    setEditKeySuccessToast(null);
    setDeleteKeySuccessToast({ roni: roniName, tokiName: deletedTokiName });
  };

  /** Jump to Roni product details (Toki approval context) from My Toki. */
  const navigateToRoniCatalogDetail = (roniName) => {
    setSelectedTokiRow(null);
    setRevealModalRowId(null);
    setEditCredentialId(null);
    setDeleteCredentialId(null);
    setResumeApiDetailsKeysTab(false);
    setProductDetailSource('my-toki');
    setSelectedRoniProduct(roniName);
    setActiveItem('toki-approval');
  };

  /** From API key approval list into the same API product details (approval context). */
  const navigateToRoniCatalogFromApproval = useCallback((roniName) => {
    setSelectedTokiRow(null);
    setRevealModalRowId(null);
    setEditCredentialId(null);
    setDeleteCredentialId(null);
    setResumeApiDetailsKeysTab(false);
    setProductDetailSource('approval-list');
    setSelectedRoniProduct(roniName);
    setActiveItem('toki-approval');
  }, []);

  const onNavToggle = () => {
    setIsNavOpen(!isNavOpen);
  };

  const onNavSelect = (event, result) => {
    console.log('Navigation selected:', result);
    if (result && result.itemId) {
      console.log('Setting active item to:', result.itemId);
      setActiveItem(result.itemId);
    }
  };

  useEffect(() => {
    setKeyDetailRequestSuccessAlert(false);
  }, [selectedTokiRow?.id]);

  const dismissKeyDetailRequestSuccessAlert = useCallback(() => setKeyDetailRequestSuccessAlert(false), []);

  useEffect(() => {
    if (!requestKeySuccessToast) return;
    const eligible =
      (activeItem === 'my-toki' && !selectedTokiRow) ||
      (activeItem === 'toki-approval' && selectedRoniProduct);
    if (!eligible) {
      setRequestKeySuccessToast(null);
    }
  }, [activeItem, selectedRoniProduct, selectedTokiRow, requestKeySuccessToast]);

  useEffect(() => {
    if (!editKeySuccessToast) return;
    const eligible =
      activeItem === 'my-toki' ||
      (activeItem === 'toki-approval' && selectedRoniProduct);
    if (!eligible) {
      setEditKeySuccessToast(null);
    }
  }, [activeItem, selectedRoniProduct, editKeySuccessToast]);

  useEffect(() => {
    if (!deleteKeySuccessToast) return;
    const eligible =
      activeItem === 'my-toki' ||
      (activeItem === 'toki-approval' && selectedRoniProduct);
    if (!eligible) {
      setDeleteKeySuccessToast(null);
    }
  }, [activeItem, selectedRoniProduct, deleteKeySuccessToast]);

  const handleGatewayNameClick = (gatewayName) => {
    setSelectedGateway(gatewayName);
    setIsGatewayDetailsOpen(true);
  };

  const handleBackToGateways = () => {
    setIsGatewayDetailsOpen(false);
    setSelectedGateway(null);
    setIsCreateGatewayOpen(false);
    setIsCreateHTTPRouteOpen(false);
  };

  const handleCreateGateway = () => {
    setIsCreateGatewayOpen(true);
    setIsGatewayDetailsOpen(false);
    setSelectedGateway(null);
    setIsCreateHTTPRouteOpen(false);
  };

  const handleCreateHTTPRoute = () => {
    setIsCreateHTTPRouteOpen(true);
    setIsGatewayDetailsOpen(false);
    setIsCreateGatewayOpen(false);
  };

  const handleCreateHTTPRouteFromRoutes = () => {
    setIsCreateHTTPRouteFromRoutes(true);
  };

  const handleBackToGatewayDetails = () => {
    setIsCreateHTTPRouteOpen(false);
    setIsCreateGatewayOpen(false);
  };

  const handleMCPServerPage = (pageType) => {
    console.log('handleMCPServerPage called with:', pageType);
    setMcpServerPageType(pageType);
    setIsGatewayDetailsOpen(false);
    setSelectedGateway(null);
    // Set activeItem to gateways to maintain navigation state
    setActiveItem('gateways');
    console.log('State updated - mcpServerPageType:', pageType, 'isGatewayDetailsOpen: false');
  };

  const handleBackToGatewayDetailsFromMCPServer = () => {
    setMcpServerPageType(null);
    setMcpServerAction(null);
    setSelectedMCPServer(null);
    setIsGatewayDetailsOpen(true);
  };

  const handleMCPServerAction = (action, serverName) => {
    console.log('handleMCPServerAction called with:', action, serverName);
    setMcpServerAction(action);
    setSelectedMCPServer(serverName);
    setMcpServerPageType(null);
    setIsGatewayDetailsOpen(false);
    setSelectedGateway(null);
    setActiveItem('gateways');
  };

  const masthead = (
    <Masthead>
      <MastheadToggle>
        <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapSm' }}>
          <PageToggleButton
            variant="plain"
            aria-label="Global navigation"
            isNavOpen={isNavOpen}
            onNavToggle={onNavToggle}
          >
            <BarsIcon />
          </PageToggleButton>
        </Flex>
      </MastheadToggle>
      
      <MastheadContent>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--pf-t--global--spacer--sm)',
            marginLeft: 'auto'
          }}
        >
          <Button
            variant="plain"
            aria-label="Applications"
            style={{ color: 'var(--pf-t--global--icon--color--regular)' }}
          >
            <ThIcon />
          </Button>
          <Button
            variant="plain"
            aria-label="Notifications"
            style={{ color: 'var(--pf-t--global--icon--color--regular)' }}
          >
            <BellIcon />
          </Button>
          <Button
            variant="plain"
            aria-label="Settings"
            style={{ color: 'var(--pf-t--global--icon--color--regular)' }}
          >
            <CogIcon />
          </Button>
          <Button
            variant="plain"
            aria-label="Help"
            style={{ color: 'var(--pf-t--global--icon--color--regular)' }}
          >
            <FaQuestionCircleRegular style={{ color: 'inherit' }} />
          </Button>
        </div>
      </MastheadContent>
    </Masthead>
  );

  const navigation = (
    <Nav onSelect={onNavSelect} aria-label="Navigation">
      <NavList>
        <NavItem
          itemId="toto"
          isActive={activeItem === 'toto'}
          onClick={() => {
            setActiveItem('toto');
            setSelectedTokiRow(null);
            setSelectedRoniProduct(null);
            setProductDetailSource(null);
          }}
        >
          Toto
        </NavItem>
        <NavItem
          itemId="my-toki"
          isActive={activeItem === 'my-toki'}
          onClick={() => {
            setActiveItem('my-toki');
            setSelectedTokiRow(null);
          }}
        >
            My Toki
        </NavItem>
        <NavItem
          itemId="toki-approval"
          isActive={activeItem === 'toki-approval'}
          onClick={() => {
            setActiveItem('toki-approval');
            setSelectedRoniProduct(null);
          }}
        >
            Toki approval
        </NavItem>
        <NavItem
          itemId="observability"
          isActive={activeItem === 'observability'}
          onClick={() => setActiveItem('observability')}
        >
          Observability
        </NavItem>
      </NavList>
    </Nav>
  );

  const sidebar = (
    <PageSidebar isNavOpen={isNavOpen}>
      <PageSidebarBody>
        {navigation}
      </PageSidebarBody>
    </PageSidebar>
  );

  const renderContent = () => {
    console.log('renderContent called - mcpServerPageType:', mcpServerPageType, 'mcpServerAction:', mcpServerAction, 'isGatewayDetailsOpen:', isGatewayDetailsOpen, 'activeItem:', activeItem);
    
    // Check MCP Server actions first
    if (mcpServerAction === 'test-connection') {
      console.log('Rendering MCPServerTestConnectionPage');
      return <MCPServerTestConnectionPage serverName={selectedMCPServer} onBack={handleBackToGatewayDetailsFromMCPServer} onCancel={handleBackToGatewayDetailsFromMCPServer} />;
    }
    
    if (mcpServerAction === 'view-logs') {
      console.log('Rendering MCPServerLogsPage');
      return <MCPServerLogsPage serverName={selectedMCPServer} onBack={handleBackToGatewayDetailsFromMCPServer} onCancel={handleBackToGatewayDetailsFromMCPServer} />;
    }
    
    // Check MCP Server pages
    if (mcpServerPageType === 'template') {
      console.log('Rendering MCPServerTemplatePage');
      return <MCPServerTemplatePage onBack={handleBackToGatewayDetailsFromMCPServer} onCancel={handleBackToGatewayDetailsFromMCPServer} />;
    }
    
    if (mcpServerPageType === 'config') {
      console.log('Rendering MCPServerConfigPage');
      return <MCPServerConfigPage onBack={handleBackToGatewayDetailsFromMCPServer} onCancel={handleBackToGatewayDetailsFromMCPServer} />;
    }
    
    if (mcpServerPageType === 'discovery') {
      console.log('Rendering MCPServerDiscoveryPage');
      return <MCPServerDiscoveryPage onBack={handleBackToGatewayDetailsFromMCPServer} onCancel={handleBackToGatewayDetailsFromMCPServer} />;
    }
    
    if (isCreateHTTPRouteOpen) {
      return <CreateHTTPRoutePage gatewayName={selectedGateway} onBack={handleBackToGatewayDetails} onCancel={handleBackToGatewayDetails} />;
    }
    
    if (isCreateHTTPRouteFromRoutes) {
      return <CreateHTTPRoutePage onBack={() => setIsCreateHTTPRouteFromRoutes(false)} onCancel={() => setIsCreateHTTPRouteFromRoutes(false)} />;
    }
    
    if (isCreateGatewayOpen) {
      return <CreateGatewayPage onBack={handleBackToGateways} onCancel={handleBackToGateways} />;
    }
    
    if (isGatewayDetailsOpen) {
      return <GatewayDetailsPage gatewayName={selectedGateway} onBack={handleBackToGateways} onCreateHTTPRoute={handleCreateHTTPRoute} onMCPServerPage={handleMCPServerPage} onMCPServerAction={handleMCPServerAction} />;
    }
    
    switch (activeItem) {
      case 'toto':
        return (
          <TotoPage
            onGoToMyToki={() => {
              setSelectedRoniProduct(null);
              setProductDetailSource(null);
              setActiveItem('my-toki');
            }}
            onGoToTokiApproval={() => {
              setSelectedRoniProduct(null);
              setProductDetailSource(null);
              setActiveItem('toki-approval');
            }}
            onGoToObservability={() => setActiveItem('observability')}
          />
        );
      case 'observability':
        return <ObservabilityPage />;
      case 'gateways':
        return <GatewaysPage onGatewayNameClick={handleGatewayNameClick} onCreateGateway={handleCreateGateway} />;
      case 'routes':
        return <RoutesPage onCreateHTTPRoute={handleCreateHTTPRouteFromRoutes} />;
      case 'toki-approval':
        if (selectedRoniProduct) {
          if (selectedTokiRow && selectedTokiRow.roni === selectedRoniProduct) {
            return (
              <TokiDetailPage
                credential={selectedTokiRow}
                breadcrumbSource="roni-catalog"
                catalogRoniName={selectedRoniProduct}
                onNavigateToRoniCatalog={() => {
                  setSelectedTokiRow(null);
                  setSelectedRoniProduct(null);
                  setProductDetailSource(null);
                  setResumeApiDetailsKeysTab(false);
                }}
                onNavigateToParentRoni={() => {
                  setSelectedTokiRow(null);
                  setResumeApiDetailsKeysTab(true);
                }}
                revealedTokiIds={revealedTokiIds}
                onOpenRevealModal={setRevealModalRowId}
                onOpenEdit={(row) => setEditCredentialId(row.id)}
                onOpenDelete={(row) => setDeleteCredentialId(row.id)}
                onRequestAnotherToki={openRequestModalFromCatalogKeyDetail}
                requestSubmitSuccessAlert={keyDetailRequestSuccessAlert}
                onDismissRequestSubmitSuccessAlert={dismissKeyDetailRequestSuccessAlert}
              />
            );
          }
          return (
            <RoniDetailsPage
              roniName={selectedRoniProduct}
              onBack={() => {
                setSelectedRoniProduct(null);
                setProductDetailSource(null);
                setResumeApiDetailsKeysTab(false);
              }}
              breadcrumbParent="Toki approval"
              onRequestApiKey={
                productDetailSource === 'my-toki'
                  ? openRequestModalFromCatalogApiDetails
                  : openRequestModalFromApproval
              }
              apiKeysRows={credentialsList.filter((c) => c.roni === selectedRoniProduct)}
              onOpenEdit={(row) => setEditCredentialId(row.id)}
              onOpenDelete={(row) => setDeleteCredentialId(row.id)}
              onOpenTokiDetail={(row) => {
                setResumeApiDetailsKeysTab(true);
                setSelectedTokiRow(row);
              }}
              resumeApiKeysTab={resumeApiDetailsKeysTab}
              onResumeApiKeysTabConsumed={consumeResumeApiDetailsKeysTab}
            />
          );
        }
        return <TokiApprovalPage onNavigateToRoniCatalog={navigateToRoniCatalogFromApproval} />;
      case 'my-toki':
        if (selectedTokiRow) {
        return (
          <TokiDetailPage
              credential={selectedTokiRow}
              onBack={() => setSelectedTokiRow(null)}
              revealedTokiIds={revealedTokiIds}
              onOpenRevealModal={setRevealModalRowId}
              onOpenEdit={(row) => setEditCredentialId(row.id)}
              onOpenDelete={(row) => setDeleteCredentialId(row.id)}
              onRequestAnotherToki={openRequestModalFromKeyDetail}
              requestSubmitSuccessAlert={keyDetailRequestSuccessAlert}
              onDismissRequestSubmitSuccessAlert={dismissKeyDetailRequestSuccessAlert}
            />
          );
        }
        return (
          <MyTokiPage
            credentialsData={credentialsList}
            onTokiNameClick={setSelectedTokiRow}
            revealedTokiIds={revealedTokiIds}
            onOpenRevealModal={setRevealModalRowId}
            onOpenEdit={(row) => setEditCredentialId(row.id)}
            onOpenDelete={(row) => setDeleteCredentialId(row.id)}
            onOpenRequestToki={openRequestFromMyKeysList}
            onNavigateToRoniCatalog={navigateToRoniCatalogDetail}
          />
        );
      default:
        return <TokiApprovalPage onNavigateToRoniCatalog={navigateToRoniCatalogFromApproval} />;
    }
  };

  const showRequestKeySuccessToast = Boolean(
    requestKeySuccessToast &&
      ((activeItem === 'my-toki' && !selectedTokiRow) ||
        (activeItem === 'toki-approval' && selectedRoniProduct))
  );

  const showEditKeySuccessToast = Boolean(
    editKeySuccessToast &&
      (activeItem === 'my-toki' ||
        (activeItem === 'toki-approval' && selectedRoniProduct))
  );

  const showDeleteKeySuccessToast = Boolean(
    deleteKeySuccessToast &&
      (activeItem === 'my-toki' ||
        (activeItem === 'toki-approval' && selectedRoniProduct))
  );

  return (
    <Page masthead={masthead} sidebar={sidebar} isContentFilled>
      {renderContent()}
      {showRequestKeySuccessToast && requestKeySuccessToast && (
        <RequestTokiSuccessToast
          roni={requestKeySuccessToast.roni}
          tokiName={requestKeySuccessToast.tokiName}
          onClose={dismissRequestKeyToast}
          onViewDetails={handleRequestSuccessViewDetails}
        />
      )}
      {showEditKeySuccessToast && editKeySuccessToast && (
        <TokiUpdatedToast
          roni={editKeySuccessToast.roni}
          tokiName={editKeySuccessToast.tokiName}
          updates={editKeySuccessToast.updates}
          onClose={dismissEditKeyToast}
          onViewDetails={handleEditSuccessViewDetails}
        />
      )}
      {showDeleteKeySuccessToast && deleteKeySuccessToast && (
        <TokiDeletedToast
          roni={deleteKeySuccessToast.roni}
          tokiName={deleteKeySuccessToast.tokiName}
          onClose={dismissDeleteKeyToast}
        />
      )}
      <RevealTokiModal
        rowId={revealModalRowId}
        onClose={() => setRevealModalRowId(null)}
        onRevealed={(id) => setRevealedTokiIds((prev) => new Set(prev).add(id))}
      />
      <EditTokiModal
        credential={editingCredential}
        isOpen={Boolean(editCredentialId && editingCredential)}
        onClose={() => setEditCredentialId(null)}
        onSave={handleEditApiKeySave}
      />
      <DeleteTokiModal
        credential={deletingCredential}
        isOpen={Boolean(deleteCredentialId && deletingCredential)}
        onClose={() => setDeleteCredentialId(null)}
        onConfirm={handleDeleteApiKeyConfirm}
      />
      <RequestTokiModal
        isOpen={requestTokiOpen}
        onClose={closeRequestTokiModal}
        onSubmit={handleRequestTokiSubmit}
        existingTokiNames={credentialNamesForRequestModal}
      />
    </Page>
  );
};

export default App; 