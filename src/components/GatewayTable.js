import React, { useState } from 'react';
import {
  Title,
  Button,
  Toolbar,
  ToolbarContent,
  ToolbarItem,
  SearchInput,
  Flex,
  FlexItem,
  Label,
  Icon,
  Dropdown,
  DropdownItem,
  DropdownList,
  MenuToggle,
} from '@patternfly/react-core';
import {
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  TableText
} from '@patternfly/react-table';
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  EllipsisVIcon,
  SortAmountDownIcon,
  SortAmountUpIcon
} from '@patternfly/react-icons';

const GatewayTable = ({ onGatewayNameClick, activeTabKey }) => {
  const [searchValue, setSearchValue] = useState('');
  const [sortBy, setSortBy] = useState({});
  const [activeSortIndex, setActiveSortIndex] = useState(null);
  const [activeSortDirection, setActiveSortDirection] = useState(null);

  const ingressRows = [
    {
      name: 'Ingress example',
      namespace: 'default',
      status: 'Enforced',
      totalRequests: '-',
      successfulRequests: '-',
      errorRate: '-%',
      errorCodes: 'None',
      type: 'ai'
    },
    {
      name: 'MCP demo ingress',
      namespace: 'svc-ingress-dmtest1',
      status: 'Enforced',
      totalRequests: '2879',
      successfulRequests: '2879',
      errorRate: '0.0%',
      errorCodes: 'None',
      type: 'mcp'
    },
    {
      name: 'healthy-ingress',
      namespace: 'toystore-orla',
      status: 'Enforced',
      totalRequests: '-',
      successfulRequests: '-',
      errorRate: '-%',
      errorCodes: 'None',
      type: 'api'
    },
    {
      name: 'healthy-ingress-2-electric-boogaloo',
      namespace: 'toystore-orla',
      status: 'Enforced',
      totalRequests: '-',
      successfulRequests: '-',
      errorRate: '-%',
      errorCodes: 'None',
      type: 'api'
    },
    {
      name: 'kserve-ingress-edge',
      namespace: 'kserve',
      status: 'Enforced',
      totalRequests: '882',
      successfulRequests: '-',
      errorRate: '100.0%',
      errorCodes: '4xx',
      type: 'api'
    },
    {
      name: 'mcp-streamable',
      namespace: 'mcp-ingress',
      status: 'Enforced',
      totalRequests: '474',
      successfulRequests: '-',
      errorRate: '100.0%',
      errorCodes: '4xx, 500',
      type: 'api'
    },
    {
      name: 'unhealthy-ingress',
      namespace: 'toystore-orla',
      status: 'Unknown',
      totalRequests: '-',
      successfulRequests: '-',
      errorRate: '-%',
      errorCodes: 'None',
      type: 'api'
    },
    {
      name: 'unhealthy-ingress-2-electric-boogaloo',
      namespace: 'toystore-orla',
      status: 'Unknown',
      totalRequests: '-',
      successfulRequests: '-',
      errorRate: '-%',
      errorCodes: 'None',
      type: 'api'
    }
  ];

  const columnNames = {
    name: 'Name',
    namespace: 'Namespace',
    status: 'Status',
    totalRequests: 'Total Requests',
    successfulRequests: 'Successful Requests',
    errorRate: 'Error Rate',
    errorCodes: 'Error Codes'
  };

  const getFilteredByTab = () => {
    let filteredByTab = [];
    
    switch (activeTabKey) {
      case 'all-ingress':
        filteredByTab = ingressRows;
        break;
      case 'http-ingress':
        filteredByTab = ingressRows.filter((row) => row.type === 'api');
        break;
      case 'ai-ingress':
        filteredByTab = ingressRows.filter((row) => row.type === 'ai');
        break;
      case 'mcp-ingress':
        filteredByTab = ingressRows.filter((row) => row.type === 'mcp');
        break;
      default:
        filteredByTab = ingressRows;
    }
    
    return filteredByTab;
  };

  const filteredIngressRows = getFilteredByTab().filter(
    (row) =>
      row.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      row.namespace.toLowerCase().includes(searchValue.toLowerCase())
  );

  const renderNamespace = (namespace) => {
    return (
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Label color="green" variant="filled" isCompact>
          NS
        </Label>
        <span style={{ marginLeft: '8px' }}>{namespace}</span>
      </div>
    );
  };

  const renderStatus = (status) => {
    const isEnforced = status === 'Enforced';
    return (
      <Flex spaceItems={{ default: 'spaceItemsXs' }} alignItems={{ default: 'alignItemsCenter' }}>
        <FlexItem>
          <Icon>
            {isEnforced ? (
              <CheckCircleIcon color="var(--pf-t--global--color--status--success--100)" />
            ) : (
              <ExclamationTriangleIcon color="var(--pf-t--global--color--status--warning--200)" />
            )}
          </Icon>
        </FlexItem>
        <FlexItem>
          <span>{status}</span>
        </FlexItem>
      </Flex>
    );
  };

  const renderErrorCodes = (errorCodes) => {
    if (errorCodes === 'None') {
      return (
        <Label color="green" variant="filled" isCompact>
          None
        </Label>
      );
    }
    
    if (errorCodes.includes(',')) {
      const codes = errorCodes.split(', ');
      return (
        <div style={{ display: 'flex', gap: '4px' }}>
          {codes.map((code, index) => (
            <Label key={index} color="red" variant="filled" isCompact>
              {code}
            </Label>
          ))}
        </div>
      );
    }
    
    return (
      <Label color="red" variant="filled" isCompact>
        {errorCodes}
      </Label>
    );
  };

  return (
    <>
      <div>
        <Toolbar>
          <ToolbarContent>
            <ToolbarItem>
              <Flex alignItems={{ default: 'alignItemsCenter' }}>
                <FlexItem>
                  <Button variant="control" aria-label="Sort by name">
                    Name
                    <SortAmountDownIcon style={{ marginLeft: '8px' }} />
                  </Button>
                </FlexItem>
                <FlexItem>
                  <SearchInput
                    placeholder="Search by name..."
                    value={searchValue}
                    onChange={(event, value) => setSearchValue(value)}
                    onSearch={(event, value) => setSearchValue(value)}
                    onClear={() => setSearchValue('')}
                  />
                </FlexItem>
              </Flex>
            </ToolbarItem>
          </ToolbarContent>
        </Toolbar>
      </div>

      <Table aria-label="Ingress table">
        <Thead>
          <Tr>
            <Th sort={{
              sortBy,
              onSort: (event, index, direction) => {
                setActiveSortIndex(index);
                setActiveSortDirection(direction);
                setSortBy({ index, direction });
              },
              columnIndex: 0
            }}>
              {columnNames.name}
            </Th>
            <Th>{columnNames.namespace}</Th>
            <Th>{columnNames.status}</Th>
            <Th sort={{
              sortBy,
              onSort: (event, index, direction) => {
                setActiveSortIndex(index);
                setActiveSortDirection(direction);
                setSortBy({ index, direction });
              },
              columnIndex: 3
            }}>
              {columnNames.totalRequests}
            </Th>
            <Th sort={{
              sortBy,
              onSort: (event, index, direction) => {
                setActiveSortIndex(index);
                setActiveSortDirection(direction);
                setSortBy({ index, direction });
              },
              columnIndex: 4
            }}>
              {columnNames.successfulRequests}
            </Th>
            <Th sort={{
              sortBy,
              onSort: (event, index, direction) => {
                setActiveSortIndex(index);
                setActiveSortDirection(direction);
                setSortBy({ index, direction });
              },
              columnIndex: 5
            }}>
              {columnNames.errorRate}
            </Th>
            <Th>{columnNames.errorCodes}</Th>
            <Th />
          </Tr>
        </Thead>
        <Tbody>
          {filteredIngressRows.map((row, rowIndex) => (
            <Tr key={rowIndex}>
              <Td>
                <Icon style={{ marginRight: '8px', color: 'var(--pf-t--global--color--brand--200)' }}>
                  <CheckCircleIcon />
                </Icon>
                {(row.name === 'Ingress example' || row.name === 'MCP demo ingress') ? (
                  <Button variant="link" isInline onClick={() => onGatewayNameClick(row.name)}>
                    {row.name}
                  </Button>
                ) : (
                  <span>{row.name}</span>
                )}
              </Td>
              <Td>{renderNamespace(row.namespace)}</Td>
              <Td>{renderStatus(row.status)}</Td>
              <Td>{row.totalRequests}</Td>
              <Td>{row.successfulRequests}</Td>
              <Td>{row.errorRate}</Td>
              <Td>{renderErrorCodes(row.errorCodes)}</Td>
              <Td>
                <Dropdown
                  onSelect={() => {}}
                  toggle={
                    <MenuToggle
                      aria-label="Actions"
                      variant="plain"
                      onClick={() => {}}
                    >
                      <EllipsisVIcon />
                    </MenuToggle>
                  }
                  isOpen={false}
                >
                  <DropdownList>
                    <DropdownItem key="edit">Edit</DropdownItem>
                    <DropdownItem key="delete">Delete</DropdownItem>
                  </DropdownList>
                </Dropdown>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </>
  );
};

export default GatewayTable; 