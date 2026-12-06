import React from "react";
import SocialBlock from "../../base/socialBlock";
import SupportLinks from "../../base/support/SupportLinks";

const Mail = React.lazy(() => import("../mail.application"));

function ContactMe() {
	return (
		<div className="uk-width-1-1">
			<div className="uk-text-center">
				<p>Find me on : </p>
				<SocialBlock />
			</div>
			<div className="contact-support">
				<SupportLinks />
			</div>
			<div className="mail-card uk-border-rounded uk-padding-small uk-margin-small">
				<Mail />
			</div>
		</div>
	);
}

export default ContactMe;
