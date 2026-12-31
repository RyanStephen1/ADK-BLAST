import LegalPage from '../components/LegalPage';
import SEO from '../components/SEO';
import { termsOfUseSections } from '../content/legal';

const TermsOfServicePage = () => (
  <>
    <SEO title="Terms of Service | ADK Co., LTD." description="Standard terms and conditions for industrial service engagements with ADK Co., LTD." path="/terms-of-service" />
    <LegalPage
      title="Terms of Service"
      intro="Defining the regulatory and operational boundaries governing all professional engagements and technical consultancies with ADK Co., LTD."
      documentLabel="Terms Of Use"
      documentTitle="ADK Co., LTD. Website Terms Of Use"
      contentsLabel="In These Terms"
      summary="These Terms govern use of this website and its content, including general informational use, business inquiries, and related interactions. They are written for ADK's Saudi-facing website presence and should be read together with the Privacy Policy and any project-specific contract or commercial agreement."
      updated="March 28, 2026"
      idPrefix="terms"
      sections={termsOfUseSections}
    />
  </>
);

export default TermsOfServicePage;
