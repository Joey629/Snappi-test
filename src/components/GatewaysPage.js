import React, { useState } from 'react';
import {
  PageSection,
  Title,
  Flex,
  FlexItem,
  Tabs,
  Tab,
  TabTitleText,
  Button
} from '@patternfly/react-core';

import GatewayTable from './GatewayTable';

const GatewaysPage = ({ onGatewayNameClick, onCreateGateway }) => {
  const [activeTabKey, setActiveTabKey] = useState('all-ingress');

  const handleTabClick = (event, tabIndex) => {
    setActiveTabKey(tabIndex);
  };

  return (
    <>
      <PageSection variant="light">
        <Title headingLevel="h1" size="2xl">
          Ingress
        </Title>
      </PageSection>
      
      <PageSection>
        <Tabs
          activeKey={activeTabKey}
          onSelect={handleTabClick}
          style={{ marginBottom: '24px' }}
        >
          <Tab eventKey="all-ingress" title={<TabTitleText>All</TabTitleText>} />
          <Tab eventKey="http-ingress" title={<TabTitleText>HTTP</TabTitleText>} />
          <Tab eventKey="ai-ingress" title={<TabTitleText>AI</TabTitleText>} />
          <Tab eventKey="mcp-ingress" title={<TabTitleText>MCP</TabTitleText>} />
        </Tabs>
        
        <Flex justifyContent={{ default: 'justifyContentFlexEnd' }} style={{ marginBottom: '16px' }}>
          <FlexItem>
            <Button variant="primary" onClick={onCreateGateway}>
              Create ingress
            </Button>
          </FlexItem>
        </Flex>
        
        <GatewayTable onGatewayNameClick={onGatewayNameClick} activeTabKey={activeTabKey} />
      </PageSection>
    </>
  );
};

export default GatewaysPage; 