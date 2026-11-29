import SiteFooter from '../components/SiteFooter'

// Home page footer: the shared site footer. The home page already ends with its own
// call to action and contact section, so the footer's big CTA is turned off here.
const Footer = () => <SiteFooter showCta={false} />

export default Footer
