import React from 'react';
import {
  PageSection,
  Title,
  Content,
  ContentVariants,
  Stack,
  StackItem,
  Grid,
  GridItem,
  Card,
  CardBody,
  Button,
  Flex,
  Divider
} from '@patternfly/react-core';
import {
  RocketIcon,
  KeyIcon,
  OutlinedClockIcon,
  ChartLineIcon,
  ArrowRightIcon
} from '@patternfly/react-icons';
import { pf } from '../styles/pf6Tokens';

const steps = [
  {
    icon: KeyIcon,
    title: 'Request a Toki',
    body:
      'Browse approved Ronis and request credentials for the APIs you need. Name your Toki and describe your use case.',
    action: 'onGoToMyToki',
    cta: 'Open My Toki'
  },
  {
    icon: OutlinedClockIcon,
    title: 'Track approval',
    body:
      'Follow Toki approval to see pending reviews and manage access for your team before keys are issued.',
    action: 'onGoToTokiApproval',
    cta: 'Toki approval'
  },
  {
    icon: ChartLineIcon,
    title: 'Example',
    body:
      'Use Observability to explore request rates, latency, and health signals for your APIs in this demo.',
    action: 'onGoToObservability',
    cta: 'Observability'
  }
];

/**
 * Landing / get-started style page introducing the Toki workflow.
 */
const TotoPage = ({ onGoToMyToki, onGoToTokiApproval, onGoToObservability }) => {
  const handlers = { onGoToMyToki, onGoToTokiApproval, onGoToObservability };

  return (
    <>
      <PageSection
        isWidthLimited
        style={{
          background: pf.color.bgSecondary,
          borderBottom: `1px solid ${pf.color.borderSubtle}`
        }}
      >
        <Stack hasGutter>
          <StackItem>
            <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapMd' }}>
              <RocketIcon
                aria-hidden
                style={{ color: pf.color.brand, width: '2.5rem', height: '2.5rem' }}
              />
              <div>
                <Title headingLevel="h1" size="2xl">
                  Toto
                </Title>
                <Content
                  component={ContentVariants.p}
                  style={{ marginTop: pf.space.sm, color: pf.color.textSubtle, maxWidth: '52rem' }}
                >
                  Get started with Toki: request API credentials, follow approvals, and explore how your traffic looks
                  in this developer portal demo.
                </Content>
              </div>
            </Flex>
          </StackItem>
          <StackItem>
            <Flex gap={{ default: 'gapMd' }} flexWrap={{ default: 'wrap' }}>
              <Button variant="primary" icon={<ArrowRightIcon />} iconPosition="right" onClick={window.openRequestFromMyKeysList}>
                Request toki
              </Button>
              <Button variant="secondary" onClick={onGoToTokiApproval}>
                Toki approval
              </Button>
              <Button variant="secondary" onClick={onGoToObservability}>
                Observability
              </Button>
            </Flex>
          </StackItem>
        </Stack>
      </PageSection>

      <PageSection isWidthLimited>
        <Stack hasGutter>
          <StackItem>
            <Title headingLevel="h2" size="xl">
              Get started in three steps
            </Title>
            <Content component={ContentVariants.small} style={{ color: pf.color.textSubtle, marginTop: pf.space.xs }}>
              Each step links to an area of the app you can try right away.
            </Content>
          </StackItem>
          <StackItem>
            <Divider />
          </StackItem>
          <StackItem>
            <Grid hasGutter>
              {steps.map((step, index) => {
                const Icon = step.icon;
                const go = handlers[step.action];
                return (
                  <GridItem key={step.title} span={12} md={4}>
                    <Card isFullHeight isCompact>
                      <CardBody>
                        <Flex direction={{ default: 'column' }} gap={{ default: 'gapMd' }} style={{ height: '100%' }}>
                          <Flex alignItems={{ default: 'alignItemsCenter' }} gap={{ default: 'gapSm' }}>
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '1.75rem',
                                height: '1.75rem',
                                borderRadius: '50%',
                                background: pf.color.bg100,
                                color: pf.color.brand,
                                fontSize: pf.font.bodySm,
                                fontWeight: pf.font.weightBold
                              }}
                            >
                              {index + 1}
                            </span>
                            <Icon style={{ color: pf.color.brand }} aria-hidden />
                            <Title headingLevel="h3" size="md">
                              {step.title}
                            </Title>
                          </Flex>
                          <Content component={ContentVariants.p} style={{ flex: 1, color: pf.color.textRegular }}>
                            {step.body}
                          </Content>
                          <Button variant="link" isInline onClick={go}>
                            {step.cta}
                          </Button>
                        </Flex>
                      </CardBody>
                    </Card>
                  </GridItem>
                );
              })}
            </Grid>
          </StackItem>
        </Stack>
      </PageSection>
      <PageSection isWidthLimited>
    <Stack hasGutter>
      <StackItem>
        <Title headingLevel="h2" size="xl">
          Real use cases
        </Title>
        <Content component={ContentVariants.p} style={{ color: pf.color.textSubtle, marginTop: pf.space.xs }}>
          This is a mock description of all use cases for the Toto page. You can list various scenarios here.
        </Content>
          <Grid hasGutter>
            <GridItem span={12} md={4}>
              <Card isFullHeight isCompact>
                <CardBody>
                  <Title headingLevel="h3" size="md">Use Case 1</Title>
                  <Content component={ContentVariants.p}>Description of use case 1.</Content>
                </CardBody>
              </Card>
            </GridItem>
            <GridItem span={12} md={4}>
              <Card isFullHeight isCompact>
                <CardBody>
                  <Title headingLevel="h3" size="md">Use Case 2</Title>
                  <Content component={ContentVariants.p}>Description of use case 2.</Content>
                </CardBody>
              </Card>
            </GridItem>
            <GridItem span={12} md={4}>
              <Card isFullHeight isCompact>
                <CardBody>
                  <Title headingLevel="h3" size="md">Use Case 3</Title>
                  <Content component={ContentVariants.p}>Description of use case 3.</Content>
                </CardBody>
              </Card>
            </GridItem>
          </Grid>
      </StackItem>
    </Stack>
  </PageSection>
</>
  );
};

export default TotoPage;
