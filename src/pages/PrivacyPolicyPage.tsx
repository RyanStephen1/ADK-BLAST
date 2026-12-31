import LegalPage from '../components/LegalPage';
import SEO from '../components/SEO';
import { privacyPolicySections } from '../content/legal';

const PrivacyPolicyPage = () => (
  <>
    <SEO title="Privacy Policy | ADK Co., LTD." description="Privacy policy and data protection protocols for ADK Co., LTD." path="/privacy-policy" />
    <LegalPage
      title="Privacy policy"
      intro="This Privacy Policy explains how we collect, use, disclose, retain, and protect personal data obtained through this website and related business communications. It is written for ADK's Saudi-facing website operations and is intended to align with applicable Saudi privacy expectations, including the Personal Data Protection Law where relevant."
      updated="March 28, 2026"
      idPrefix="privacy"
      sections={privacyPolicySections}
    />
  </>
);

export default PrivacyPolicyPage;
