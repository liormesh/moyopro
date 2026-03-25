#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const SITE_DIR = __dirname;

// ============================================================
// DATA
// ============================================================

const animationProjects = [
  { slug: 'a-story-that-begins-with-a-post', title: 'A Story That Begins with a Post', subtitle: 'Hot 8', client: 'Hot TV', project: 'Doco 8 – A story that begins with a post', description: 'A documentary produced for HOT (Israeli cable) by Ami Glam Productions and the director Amalia Margolin. The film occurs on the Facebook platform. We were asked to design \'Facebook\' covers for a number of characters in the series, reconstruct/simulate incidents using animation to give the production the ability to present segments that were non-existent on film. Our challenge was to reconstruct Facebook pages and create an application behavior in the animation.', link: 'https://www.youtube.com/watch?v=ZjZXIoDlsfQ', heroImage: '', videos: ['https://www.youtube.com/embed/QnUTiaZ0fcQ'], gallery: ['doco8_laptop-mockup-min-1030x723.jpg', 'draws-min.jpg'], thumb: 'Jungle-Test-min.jpg' },
  { slug: 'adro', title: 'Adro', subtitle: 'Folding Lift Trolley', client: 'Adro', project: 'Folding lift trolley', description: 'A short promotional film aimed at enlisting investors for an innovative product, a trolley for apartment building elevators, rather than dragging your purchases, the trolley will carry your bags up to a specific weight.', link: 'https://vimeo.com/96678908', heroImage: '', videos: ['https://player.vimeo.com/video/96678908'], gallery: [], thumb: 'ADRO-01-min.jpg' },
  { slug: 'bio-nexus-aero-nexus', title: 'Bio Nexus - Aero Nexus', subtitle: '', client: 'Bio-Nexus', project: 'Aero-Nexus', description: 'The third of a series of films that we have produced for Bio-Nexus Ltd. A company that offers system management solutions for emergency organizations (e.g. EMT, police, fire), airlines and large factories. The film offers a quick and simple explanation of what the system can provide to the potential Bio-Nexus client, in the field of industry. The film is a 3D clip accompanied by infographic segments.', link: 'http://www.bio-nexus.com/aero-nexus/', heroImage: '', videos: ['https://player.vimeo.com/video/251507999'], gallery: [], thumb: 'image_2-min.jpg' },
  { slug: 'bio-nexus-and-impact-the-visor', title: 'Bio-Nexus and Impact - The Visor', subtitle: '', client: 'Bio-Nexus', project: 'Visor', description: 'The film offers a quick and simple explanation of what the product can do. A Visor that helps potential user to preform best on the field. The film is a 3D clip accompanied by infographic segments.', link: '', heroImage: '', videos: ['https://player.vimeo.com/video/80357317'], gallery: [], thumb: 'Visor-min.jpg' },
  { slug: 'bio-nexus-care-nexus', title: 'Bio-Nexus - Care-Nexus', subtitle: '', client: 'Bio-Nexus', project: 'Care-Nexus', description: 'The fourth of a series of films that we have produced for Bio-Nexus Ltd, a company that offers system management solutions for emergency organizations (e.g. EMT, police, fire), airlines and large corporations. The film offers a quick and simple explanation of what the system can provide to the potential Bio-Nexus client, in the field of industry. The film is a 3D clip accompanied by infographic segments.', link: 'http://www.bio-nexus.com/care-nexus/', heroImage: '', videos: ['https://player.vimeo.com/video/210395964'], gallery: [], thumb: 'Bio_Nexus_Part2_00136-min.jpg' },
  { slug: 'bio-nexus-medical', title: 'Bio-Nexus - Medical', subtitle: '', client: 'Bio-Nexus', project: 'Care-Nexus', technique: '3D Animation', description: 'The second of a series of films that we have produced for Bio-Nexus Ltd, a company that offers system management solutions for emergency organizations (e.g. EMT, police, fire), airlines and large corporations. The film offers a quick and simple explanation of what the system can provide to the potential Bio-Nexus client, in the field of industry. The film is a 3D clip accompanied by infographic segments.', link: 'http://www.bio-nexus.com/bio-nexus-medical/', heroImage: '', videos: ['https://player.vimeo.com/video/128995086'], gallery: [], thumb: 'image_1-min.jpg' },
  { slug: 'excelando', title: 'Excelando', subtitle: '', client: 'Excelando', project: 'Branding', description: 'The company offers advanced BI solutions. The studio accompanied Excelando from a branding/design standpoint for a very long period. The project contains a series of company training films for which we were requested to develop a 3D animated opening logo that would be identified with the company.', link: 'https://www.excelando.co.il/', heroImage: '', videos: ['https://www.youtube.com/embed/Dc4WEhwSg4s'], gallery: [], thumb: 'Excelando_logo-min.jpg' },
  { slug: 'family-business', title: 'Family Business', subtitle: 'Yes Doco', client: 'Ephrati productions', project: 'Family Business', description: 'A documentary series about family managed businesses and the relationships between the individuals involved. In the project, we were asked to design and create a visual language, opener, and transitional segments for the series. The Technique — Use of an illustrated two-dimensional language environment to which video clips of the series characters were embedded into the content.', link: '', heroImage: 'Simonov2-min-1.jpg', videos: ['https://player.vimeo.com/video/210395321'], gallery: [], thumb: 'Hem_LS-min.jpg' },
  { slug: 'family-business-2', title: 'Odeta', subtitle: 'Yes', client: 'Ephrati productions', project: 'Odeta Opener', description: 'An opening segment for a new TV show on Israel Channel 20 — Two versions of the animation we offered.', link: '', heroImage: 'Odeta_Logo_animation2-min.jpg', videos: ['https://www.youtube.com/embed/UoIk-Sznu_w'], gallery: [], thumb: 'Family_bizz-min.jpg' },
  { slug: 'gps-dome', title: 'GPS Dome', subtitle: '', client: 'Focus telecom', project: 'GPS Dome', description: 'Focus Telecom Co. Ltd began recruitment of investors for its massive cyber initiative, designed to protect the full range of GPS devices against attack (jamming or spoofing). We produced a simple, informative promotional animated film that simulated the product\'s capabilities in a situation in which there is a direct attack on a GPS device and how the company is capable of confronting these threats. The successful film also appears in an article written about the Global Security and Cyber Conference held in Israel in November 2016.', link: 'http://www.gpsdome.com/', heroImage: '', videos: ['https://player.vimeo.com/video/171290019'], gallery: [], thumb: 'image_6-min-1030x579.jpg' },
  { slug: 'grsee', title: 'GRSee', subtitle: '', client: 'GRSee', project: 'Re-branding', description: 'The company specializes in information security and cyber defense for businesses. The customer asked that we re-brand the company and adapt it to an American audience. For this, we re-branded the company, designed and uploaded a new website, and produced a short animated promotional clip.', link: 'https://grsee.com/', heroImage: '', videos: ['https://player.vimeo.com/video/210396451'], gallery: ['Brochure-Mockup-min-1030x773.jpg', 'GRSee_Business_card_mockup.jpg', 'Branding_gallery_0011_laptop-templete-grsee-min.jpg', 'uniquegraph-_-flyer-mockup.jpg', 'uniquegraph-_-flyer-mockup2.jpg', 'Branding_gallery_0010_Logo-min.jpg'], thumb: 'GRSee_00786-min.jpg' },
  { slug: 'hanson', title: 'Hanson', subtitle: 'Truck Drivers Safety Film', client: 'Hanson', project: 'Truck drivers safety film', description: 'Hanson Israel Ltd. is a leading supplier of raw materials to the construction and infrastructure industry in Israel. They wanted to create a safety film for their truck drivers. A fun film for a serious subject.', link: 'https://youtu.be/bEnLg5u2mQc', heroImage: '', videos: ['https://www.youtube.com/embed/bEnLg5u2mQc'], gallery: [], thumb: 'Hanson_Arie-min.jpg' },
  { slug: 'highlight-surgery-sim', title: 'Highlight - Surgery Simulation', subtitle: '', client: 'Highlight Films', project: 'Simulation of Breast Reduction Surgery', technique: '3D Animation, Realistic Rendering', description: 'As part of a promotional film illustrating a breast reduction surgical technique. We were asked to create a 3D simulation of the medical procedure.', link: 'http://www.highlight.co.il/', heroImage: '', videos: ['https://www.youtube.com/embed/om8s4ZAcc6o'], gallery: [], thumb: 'Surgery-002-min.jpg' },
  { slug: 'kramer-electronics', title: 'Kramer Electronics', subtitle: '', client: 'Kramer Electronics', project: 'Product Simulations', description: 'Kramer Electronics Ltd is a global company specializing in providing video solutions to companies or events. 1 — An advanced multi-screen video simulator. We were asked to create an animated simulation designed to present the system\'s characteristics and behavior to potential clients. 2-3 — The simulations show a portion of the solutions offered customers from the company.', link: 'https://www.kramerav.com/', heroImage: '', videos: ['https://player.vimeo.com/video/163394254'], gallery: [], thumb: 'Kramer-Vid-02-Full2-min.jpg' },
  { slug: 'limbobo', title: 'Limbobo', subtitle: '"Latet Tikva" Association', client: 'Latet-Tikva', project: 'Limbobo', description: 'A short animated series comprised of twelve two-minute episodes we are producing for the "Latet Tikva" Association. Limbobo is a lion cub, the son of the Lion King, who only recently discovered he has a difficult illness and needs to be hospitalized for a variety of tests and treatments. As viewers, we watch him undergo the process, until such time that he recovers and can return to the jungle and the savannah. The series is the life work of the author Eti Tammuz and based upon a children\'s book that she wrote. In cooperation with the association and Eti, we are producing this series intended to help sick children cope with their situation.', link: 'https://www.youtube.com/watch?v=kFhyls68eqU', heroImage: 'Jungle-Test-min.jpg', videos: ['https://www.youtube.com/embed/kFhyls68eqU'], gallery: ['Jungle-Test-min.jpg', 'BOBO-min.jpg', 'hospital-min.jpg', 'limbobo_sketch-min-1.jpg'], thumb: 'Mov_seq_00265-min.jpg' },
  { slug: 'meni-med', title: 'Meni-Med', subtitle: 'Spinal Retractor', client: 'Meni-Med', project: 'Spinal Retractor', description: 'Meni-Med is a medical technology company. This \'Explainer Video\' shows how doctors can use this product in their work. A 3D animation in a Limbo space with some motion graphics.', link: '', heroImage: '', videos: ['https://player.vimeo.com/video/96678595'], gallery: [], thumb: 'Meni-Med-Out-06-Lz-min.jpg' },
  { slug: 'microdel', title: 'Microdel', subtitle: 'Sea Dream', client: 'Microdel', project: 'Sea Dream Fisheries', technique: '3D Animation', description: 'An inspirational animated film produced for Microdel Ltd, with the objective of serving as a magical opening for the company\'s presentation intended to draw investors to one of its large-scale projects, an "indoor" land-based aquaculture farm.', link: 'http://www.microdel.co.il/', heroImage: '', videos: ['https://player.vimeo.com/video/90800203'], gallery: ['frame_3-min.jpg'], thumb: 'FishFarm_min.jpg' },
  { slug: 'migdal-fundraising', title: 'Migdal - Fundraising', subtitle: '', client: '"Latet Tikva" Association', project: 'Brick Tower', technique: 'Realistic 3D, with the use of Infographics', description: 'A fundraising film for the "Latet Tikva" [To Give Hope] Association that seeks to improve the lives of hospitalized and ill children. The film is intended to raise awareness and subsequently increase the level of contributions. In the background a mother\'s voice tells the viewer her story, while viewing a tower of blocks meant to simulate a house whose foundations have been compromised.', link: 'https://www.latettikva.co.il/', heroImage: '', videos: ['https://player.vimeo.com/video/128995085'], gallery: [], thumb: 'Migdal-min.jpg' },
  { slug: 'mini-max', title: 'Mini Max Stool', subtitle: '', client: 'Mini Max', project: 'Mini Max stool', description: 'In a world where taking a seat anywhere you want sometimes means carrying a heavy folding stool, or being left with no comfort at all, retailers have an opportunity to close a gap in the market with a respected brand that\'s already been proven successful in the international market. Mini Max\'s simplicity and style have made it a consumer favorite with thousands of satisfied customers across the world, and across an abundance of industries and usages.', link: 'https://www.youtube.com/watch?v=kQgARfVlm6Y', heroImage: 'cover-min.png', videos: ['https://www.youtube.com/embed/kQgARfVlm6Y'], gallery: [], thumb: 'Odeta_Logo_animation2-min.jpg' },
  { slug: 'ofek-matah', title: 'Ofek - Matah', subtitle: '', client: 'CET "Matach"', project: 'Ofek', technique: '2D Animation', description: 'Engages in the development of educational applications and technologies for schoolchildren of all ages. We were asked to produce a number of explanatory/training films to present certain subjects/applications that the client was interested in presenting to its customers.', link: 'http://www.home.cet.ac.il/', heroImage: 'Ofek-All-01-min-1.jpg', videos: ['https://www.youtube.com/embed/9-8-xuHwhbk'], gallery: [], thumb: 'Ofek-All-01-min.jpg' },
  { slug: 'shvilim-matah', title: 'Shvilim - Matah', subtitle: '', client: 'CET "Matach"', project: 'Shvilim', technique: 'Video and 2D Animation', description: 'Engages in the development of educational applications and technologies for schoolchildren of all ages. We were asked to produce a number of explanatory/training films to present certain subjects/applications that the client was interested in presenting to its customers.', link: 'http://www.home.cet.ac.il/', heroImage: 'Shvilim-Plus_x264-min-1.jpg', videos: ['https://www.youtube.com/embed/9-8-xuHwhbk'], gallery: [], thumb: 'Shvilim-Plus_x264-min.jpg' },
  { slug: 'the-bee-film', title: 'Bee - Rosh Hashanah Blessing', subtitle: 'Jewish New Year', client: 'Moyo', project: 'Rosh Hashana', description: 'If you would like to gain a better understanding of what we do, this is a classic example — for the objective of marketing and presenting our capabilities at Moyo Animation and Branding. In advance of Rosh Hashanah, we produced a 50-second Explainer video, explanatory/training animated clip about bees and a teaspoon of honey.', link: 'https://www.youtube.com/watch?v=4mAd2HbBqAk', heroImage: '', videos: [], gallery: [], thumb: 'Shana-Tova-Moyo-Bee-min.jpg' },
  { slug: 'the-big-trip', title: 'The Big Trip', subtitle: '', client: 'YES Doco', project: 'The Big Trip', technique: '2D animation combined with photographs', description: 'A documentary film accompanies a group of Israeli parents of young people leaving for their big \'after the army\' trip. The parents travel to join their children, exposing us to the relationships and dynamics between them. The studio was asked to design an opening segment and transitions for the series.', link: 'https://www.youtube.com/watch?v=s3cIP4X1ttQ', heroImage: '', videos: ['https://www.youtube.com/embed/s3cIP4X1ttQ'], gallery: [], thumb: 'TheBigTrip_2-min.jpg' },
  { slug: 'the-holon-theater', title: 'The Holon Theater', subtitle: '', client: 'The Holon Theater', project: 'New opening', description: 'For the new and improved Holon\'s theater building, we produced them a branding film, staring the amazing Dror Keren. Enjoy, we did.', link: '', heroImage: '', videos: ['https://www.youtube.com/embed/OaqG1pKjaCQ'], gallery: [], thumb: 'holon.png' },
  { slug: 'theblacksabbath', title: 'The Black Sabbath', subtitle: 'Trailer', client: 'Moyo', project: 'The Black Sabbath Trailer', description: 'Gadi was only 4 years old when this big event Friday night, after the Sabbath began. During the War of Independence in 1948, the Jewish neighborhoods in Jerusalem were under siege. What happened on that Sabbath will haunt him and his family forever. A short film based on a true story that follows a child\'s perspective on the tragic Sabbath. Directed & Produced by: Meital Meshullam & Hanan Liberman. Animated by: Shuki Gamliel. Sound: Yonatan Molian.', link: 'https://youtu.be/3eBZ47l520I', heroImage: 'TBS-min.jpg', videos: ['https://www.youtube.com/embed/3eBZ47l520I'], gallery: [], thumb: 'TBS-min.jpg' },
  { slug: 'think-next', title: 'Think Next', subtitle: 'Microsoft Israel', client: 'Microsoft Israel', project: 'Think Next event', description: 'An advanced technology conference sponsored by Microsoft that brings together and presents a number of innovative start-up initiatives. We were asked to edit, design and produce the animation for the events film\'s graphic packaging.', link: '', heroImage: 'think_next-min.jpg', videos: ['https://www.youtube.com/embed/1-NL_nkBA_Y'], gallery: [], thumb: 'think_next-min.jpg' },
  { slug: 'tnuva', title: 'Tnuva', subtitle: 'Sales Department Annual Event', client: 'Tnuva', project: 'Sales Department Annual Event', description: 'This in-house film was produced for a company event of one of the largest companies in the Israeli economy. We were asked to produce, research, write, create, design, edit and animate as well as adapt the sound track and package the film, intended for the company event, all this in a very tight timetable.', link: 'https://www.youtube.com/watch?v=DvpavQmSxp8', heroImage: '', videos: ['https://www.youtube.com/embed/DvpavQmSxp8'], gallery: [], thumb: 'Tnuva-120-Sec-Biped-min.jpg' },
  { slug: 'ttm', title: 'TTM', subtitle: 'Hemorrhoids', client: 'TTM', project: 'TTM Film 02', description: 'TTM is a new company that produces and markets natural medicinal preparations. The company sought to enter the market and brand themselves as a reliable company that produces and markets quality and upscale products. The studio accompanied the company in its initial steps towards introducing its products into the market. Hemorrhoids — An explanatory film relating to a set of products intended specifically for the treatment of hemorrhoids. We were required to simulate a workspace that does not actually exist; therefore, we filmed the actress/scientist in a green screen studio and created a high quality VFX compositing, realistic 3D virtual environment.', link: 'https://vimeo.com/210396893', heroImage: '', videos: ['https://player.vimeo.com/video/210396893'], gallery: [], thumb: 'TTM_-28-11-16-2-min.jpg' },
  { slug: 'ttm-plus', title: 'TTM Plus', subtitle: '', client: 'TTM Ltd', project: 'TTM Film 01', description: 'TTM is a new company that produces and markets natural medicinal preparations. The company sought to enter the market and brand themselves as a reliable company that produces and markets quality and upscale products. The studio accompanied the company in its initial steps towards introducing its products into the market. Film No. 1 — Commercial — we were asked to produce a short clip that presents the company, its unique set of services and differentiates it from its competitors.', link: 'https://vimeo.com/183477427', heroImage: 'TTM_-28-11-16-2-min.jpg', videos: ['https://player.vimeo.com/video/183477427'], gallery: [], thumb: 'cover-min.png' },
  { slug: 'utopia-park', title: 'Utopia Park', subtitle: '', client: 'Utopia Park', project: 'Visitor Center', description: 'A 3D stereoscopic film with glasses. The main visitors Center film for Utopia Park. A combination of 3D photography and 3D character animation.', link: 'https://www.youtube.com/watch?v=aAd6GSsT_UU', heroImage: '', videos: ['https://www.youtube.com/embed/aAd6GSsT_UU'], gallery: [], thumb: 'Utopia-min.jpg' },
  { slug: 'yom-hamishi-minecraft', title: 'Yom Hamishi - Minecraft', subtitle: '', client: 'Moyo', project: 'Marketing', description: 'Something fun that we did for a weekend spin-off on the wave of films pertaining to the subject.', link: 'https://www.youtube.com/watch?v=Y29mIQqjqi8', heroImage: '', videos: ['https://www.youtube.com/embed/Y29mIQqjqi8', 'https://www.youtube.com/embed/LwTqX4gpLRY', 'https://www.youtube.com/embed/k30PiRbZbow'], gallery: [], thumb: 'Yom_haishi-min.jpg' },
];

const brandingProjects = [
  { slug: 'aba', title: 'ABA', subtitle: '', client: 'ABA', project: 'Branding Design', description: 'ABA manufactures and operates scientific, sophisticated and complex, playgrounds aimed at providing children with a learning experience while playing. ABA is one of our studio\'s regular customers and as such enjoys ongoing business consultations, starting from the design of a multi-lingual printed catalog, product still shots and 3D simulations of its products set for sale as well as the production of marketing films in a variety of languages.', link: '', heroImage: 'Branding_gallery_0022_catalog-min.jpg', videos: [], gallery: ['Branding_gallery_0022_catalog-min.jpg', 'flayer20.jpg', 'flayer1.jpg'], thumb: 'Branding_gallery_0022_catalog-min.jpg' },
  { slug: 'aba-simulations', title: 'ABA - Simulations', subtitle: '', client: 'ABA', project: 'Branding Design', description: 'ABA manufactures and operates scientific, sophisticated and complex, playgrounds aimed at providing children with a learning experience while playing. ABA is one of our studio\'s regular customers and as such enjoys ongoing business consultations, starting from the design of a multi-lingual printed catalog, product still shots and 3D simulations of its products set for sale as well as the production of marketing films in a variety of languages.', link: '', heroImage: 'Branding_gallery_0021_Cover-ABA-min.jpg', videos: [], gallery: ['Branding_gallery_0021_Cover-ABA-min.jpg'], thumb: 'Branding_gallery_0021_Cover-ABA-min.jpg' },
  { slug: 'covertix', title: 'Covertix', subtitle: '', client: 'Covertix', project: 'Re-branding', description: 'A company that deals in securing corporate information in the "cloud". We developed the company\'s website, while integrating and developing the existing design.', link: 'https://www.covertix.com/', heroImage: 'Cover-covertix-min.jpg', videos: [], gallery: ['Branding_gallery_0019_laptop-templete-covertix-min.jpg', 'web_covertix-min.jpg'], thumb: 'Branding_gallery_0016_laptop-templete-E2G-min-1.jpg' },
  { slug: 'covertix-2', title: 'Covertix Landing Page', subtitle: '', client: 'Covertix', project: 'Re-branding', description: 'A company that deals in securing corporate information in the "cloud". We developed the company\'s website, while integrating and developing the existing design.', link: 'https://www.covertix.com/', heroImage: 'Branding_gallery_0018_landing_page-min-1.jpg', videos: [], gallery: ['Branding_gallery_0018_landing_page-min-1.jpg'], thumb: 'Branding_gallery_0009_Boeing_737_04-min.jpg' },
  { slug: 'easy-2-give', title: 'Easy 2 Give', subtitle: '', client: 'Easy 2 Give', project: 'Re-branding', description: 'This is a start-up company that provides an automated gift service for weddings. For the benefit of its users, a website was created to be used by the guests of the registered wedding. The site was designed according to the subject and compliant with the business consulting services field of Excelando. Print and website design. Throughout the process, the studio accompanied the company and addressed the client\'s needs.', link: 'http://www.easy2give.co.il/', heroImage: 'Cover-E2G-min.jpg', videos: [], gallery: ['Cover-E2G-min.jpg', 'E2G-site-design-min.jpg', 'Post_machine02-min.jpg', 'Post_machine01-min.jpg'], thumb: 'Branding_gallery_0000_Vintage-Logo-Mock-Up-GB-min.jpg' },
  { slug: 'ernest-and-young', title: 'Ernest and Young', subtitle: '', client: 'Ernest and Young', project: 'Re-branding', description: 'A full range of activities from print design to interactive and animation of the EY brand, as well as design of the company\'s business presentation. The colorful palette inspired by the design of the company\'s logo.', link: 'http://www.ey.com/', heroImage: 'Cover-EY-min.jpg', videos: [], gallery: ['EY-PPT-min.jpg'], thumb: 'Branding_gallery_0004.jpg' },
  { slug: 'fogel-ip', title: 'Fogel IP', subtitle: '', client: 'Fogel IP', project: 'Brochure', description: 'Consults and supports the patent writing industry. In advance of a conference in the US, the company ordered a marketing brochure, designed to assist the company staff attending the conference, differentiate it from its competition and promote the company.', link: '', heroImage: 'Branding_gallery_0013_Brochure-fogel-min.jpg', videos: [], gallery: ['Brochure-fogel-min.jpg'], thumb: 'Branding_gallery_0013_Brochure-fogel-min.jpg' },
  { slug: 'full-philippines', title: 'Full Philippines', subtitle: 'Website', client: 'Full Philippines', project: 'Website Design', description: 'Full Philippines is an e-commerce company that offers delivery and clearinghouse services in the Philippines. The objective was to construct a website that would promote the company\'s expertise, while developing a design language that appeals to an international audience.', link: '', heroImage: 'Cover-Full-P.jpg', videos: [], gallery: ['image_4-min.jpg', 'Web_design_09-min.jpg'], thumb: 'Branding_gallery_0018_landing_page-min-1.jpg' },
  { slug: 'grsee', title: 'GRSee - Website', subtitle: '', client: 'GRSee', project: 'Re-branding', description: 'GRSee is a cyber-company that wanted to re-brand themselves for the American audience. The company came to us with a completed strategic analysis and accurate messages they wished to adapt to the US market. We developed a full-scale and comprehensive design language for the company, while preserving its values, message and designed its logo, business card, brochure, roll-up, documents and email signature stamp.', link: 'http://grsee.com/', heroImage: 'Cover-grsee-min.jpg', videos: [], gallery: ['Branding_gallery_0011_laptop-templete-grsee-min.jpg', 'Design_WP5-min.jpg', 'Logo-min-845x684.jpg', 'Grsee-logo-min-845x554.png', 'Brochure-Mockup-min-845x684.jpg'], thumb: 'Branding_gallery_0010_Logo-min.jpg' },
  { slug: 'iai', title: 'Israel Aircraft Industries (IAI)', subtitle: '', client: 'Israel Aircraft Industries (IAI)', project: '3D Modeling', description: 'We provided 3D simulations of passenger aircraft undergoing a transition to cargo craft. The simulations were used to recruit potential customers.', link: '', heroImage: 'Branding_gallery_0009_Boeing_737_04-min.jpg', videos: [], gallery: ['Branding_gallery_0009_Boeing_737_04-min.jpg'], thumb: 'image_4-min-1030x579.jpg' },
  { slug: 'ligdol-im-hateva', title: 'Growing Up with Nature', subtitle: 'Ligdol Im HaTeva', client: 'Ligdol Im HaTeva', project: 'Re-branding', description: 'Here we designed a logo and visual language for a company that brings children together with exotic animals in an informal educational framework.', link: 'https://www.facebook.com/ligdolimhateva/', heroImage: 'Cover-Yael-min.jpg', videos: [], gallery: ['Branding_gallery_0001_Business-card-mockup-min.jpg', 'Cover-Yael-min.jpg'], thumb: 'Branding_gallery_0022_catalog-min.jpg' },
  { slug: 'me-me-me', title: 'Me Me Me', subtitle: '', client: 'Me me me', project: 'Re-branding', description: 'Me me me is a YouTube content production company. We designed a website for the "Entering the Closet" web series. The site was designed for a target audience of young female adolescents who enjoy fashion and styling.', link: 'http://www.mememestudios.com/', heroImage: 'Cover-Me-me-me-min.jpg', videos: [], gallery: ['Branding_gallery_0006_laptop-min.jpg', 'Yoav-n-leon-min.jpg'], thumb: 'Branding_gallery_0007_Lital_laptop-min.jpg' },
  { slug: 'medi-risk', title: 'Medi-Risk', subtitle: '', client: 'Medi-Risk', project: 'Re-branding', description: 'Medi-Risk is a company that engages in the field of medicine. For the company, we designed a web-based medical questionnaire to be used by its customers. A series of 3D models were integrated into each questionnaire for the convenience of the user interface.', link: 'http://medi-risk.com', heroImage: 'Cover-Medi-risk-min.jpg', videos: [], gallery: ['medi-risk2-min.jpg'], thumb: 'Branding_gallery_0014_PPT-Design-min.jpg' },
  { slug: 'retail-services', title: 'Retail Services', subtitle: '', client: 'Retail Services', project: 'Re-branding', description: 'The company specializes in styling and fashion shops. To benefit from its services, we developed a WP based website, and a training presentation that updates per customer on an individual basis.', link: 'http://www.retailservices.co.il/', heroImage: 'CoverRetail_service-min.jpg', videos: [], gallery: ['PPT-Design-min.jpg'], thumb: 'Branding_gallery_0006_laptop-min.jpg' },
  { slug: 'tbx', title: 'TBX', subtitle: '', client: 'TBX', project: 'Re-branding', description: 'TBX is an e-Commerce start-up for virtual account ATM (deposit) devices. We provided full-scale consultative, print, interactive and animation services.', link: 'https://www.facebook.com/travelersboxx/', heroImage: 'Cover-TBX-min.jpg', videos: [], gallery: ['MATIRIEL2-min.jpg', 'Cover-TBX.jpg', 'LandingPage_V03.jpg', 'machines-min.jpg', 'Water-All_ad-min.jpg'], thumb: 'Branding_gallery_0001_Business-card-mockup-min.jpg' },
  { slug: 'yachdav', title: 'Together (Yachdav)', subtitle: '', client: 'Yachdav', project: 'Re-branding', description: 'We designed the logo of this company that prepares and trainings young people for meaningful and significant IDF service. The logo was meant to integrate the substance of the company\'s service, its values, the love of the others, the country and mutual assistance.', link: '', heroImage: 'Cover-Yahdav-min.jpg', videos: [], gallery: ['Branding_gallery_0000_Vintage-Logo-Mock-Up-GB-min.jpg'], thumb: 'Branding_gallery_0021_Cover-ABA-min.jpg' },
];

// ============================================================
// TEMPLATES
// ============================================================

function esc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function headerHTML(activePage, pathPrefix = '') {
  const pages = [
    { name: 'Home', href: `${pathPrefix}index.html` },
    { name: 'Animation', href: `${pathPrefix}animation.html` },
    { name: 'Branding', href: `${pathPrefix}branding.html` },
    { name: 'Contact', href: `${pathPrefix}contact.html` },
  ];
  return `
  <header class="header">
    <div class="container">
      <a href="${pathPrefix}index.html" class="header__logo">
        <img src="${pathPrefix}images/logo_moyo_white-min.png" alt="MOYO Productions" width="300" height="100">
      </a>
      <button class="header__toggle" aria-label="Menu">&#9776;</button>
      <nav class="header__nav">
        ${pages.map(p => `<a href="${p.href}"${p.name === activePage ? ' class="active"' : ''}>${p.name}</a>`).join('\n        ')}
      </nav>
    </div>
  </header>`;
}

function contactSectionHTML(pathPrefix = '') {
  return `
  <section class="section section--pattern" id="contact">
    <div class="container">
      <h2 class="text-center gold">Contact Us</h2>
      <img src="${pathPrefix}images/lines-color_0002_line-copy-13-min.png" alt="" class="deco-line">
      <p class="text-center" style="margin-bottom: 10px; color: #ccc;">Get in touch with us!</p>
      <p class="text-center" style="margin-bottom: 40px; color: #999; font-size: 14px;">Thinking about contacting us? There is no better time than now. Contact us and we'll get back to you very soon.</p>

      <div class="contact-grid">
        <form class="contact-form" action="https://formspree.io/f/moyopro" method="POST">
          <input type="text" name="name" placeholder="Full Name *" required>
          <input type="tel" name="phone" placeholder="Phone *" required>
          <input type="email" name="email" placeholder="E-Mail *" required>
          <input type="text" name="company" placeholder="Company">
          <textarea name="message" placeholder="Your message *" required></textarea>
          <button type="submit">Send message</button>
          <div class="status-msg"></div>
        </form>

        <div class="contact-info">
          <div class="contact-info__item">
            <img src="${pathPrefix}images/click_icon.png" alt="Email">
            <p><a href="mailto:info@moyopro.com">info@moyopro.com</a></p>
          </div>
          <div class="contact-info__item">
            <img src="${pathPrefix}images/phone_icon.png" alt="Phone">
            <p>
              Office: <a href="tel:+97236248563">+972-3-6248563</a><br>
              Hanan: <a href="tel:+972542373726">+972-54-2373726</a><br>
              Meital: <a href="tel:+972507888994">+972-50-7888994</a>
            </p>
          </div>
          <div class="contact-info__item">
            <img src="${pathPrefix}images/address_icon-min.png" alt="Address">
            <p>Hakishor 3, Tel-Aviv, Israel<br>Zip: 6816713</p>
          </div>
          <img src="${pathPrefix}images/Lets-talk.png" alt="Let's talk" class="contact-side-image">
        </div>
      </div>
    </div>
  </section>`;
}

function footerHTML(pathPrefix = '') {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__col">
          <h4>Address</h4>
          <p>Hakishor 3, Tel-Aviv<br>Israel, Zip: 6816713</p>
        </div>
        <div class="footer__col">
          <h4>Phone</h4>
          <p>
            <a href="tel:+97236248563">+972-3-6248563</a><br>
            <a href="tel:+972542373726">+972-54-2373726</a><br>
            <a href="tel:+972507888994">+972-50-7888994</a>
          </p>
        </div>
        <div class="footer__col">
          <h4>Email</h4>
          <p><a href="mailto:info@moyopro.com">info@moyopro.com</a></p>
        </div>
        <div class="footer__col">
          <h4>Follow Us</h4>
          <div class="footer__social">
            <a href="https://www.facebook.com/MoyoMotionProduction/" target="_blank" rel="noopener"><img src="${pathPrefix}images/social_btn_0000_FB-min.png" alt="Facebook"></a>
            <a href="https://www.youtube.com/user/MoyoMoPro" target="_blank" rel="noopener"><img src="${pathPrefix}images/social_btn_0003_youtube-min.png" alt="YouTube"></a>
            <a href="https://vimeo.com/user20557799" target="_blank" rel="noopener"><img src="${pathPrefix}images/social_btn_0001_Vimeo-min.png" alt="Vimeo"></a>
            <a href="#" target="_blank" rel="noopener"><img src="${pathPrefix}images/social_btn_0001_linkdn-min.png" alt="LinkedIn"></a>
          </div>
        </div>
      </div>
      <div class="footer__bottom">&copy; MOYO Animation and Branding. All rights reserved.</div>
    </div>
  </footer>`;
}

function lightboxHTML() {
  return `
  <div class="lightbox">
    <button class="lightbox__close">&times;</button>
    <img src="" alt="Lightbox">
  </div>`;
}

function pageShell(title, activePage, bodyContent, pathPrefix = '') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)} | MOYO Productions</title>
  <meta name="description" content="MOYO Productions - Design and animation studio based in Tel-Aviv, Israel. Animation, branding, and visual storytelling.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${pathPrefix}css/style.css">
</head>
<body>
  <div class="preloader"><div class="preloader__spinner"></div></div>
${headerHTML(activePage, pathPrefix)}
${bodyContent}
${footerHTML(pathPrefix)}
${lightboxHTML()}
  <script src="${pathPrefix}js/main.js"></script>
</body>
</html>`;
}

// ============================================================
// PAGE BUILDERS
// ============================================================

function buildHomepage() {
  const body = `
  <!-- Hero -->
  <section class="hero" style="background-image: url('images/Jungle-Test-min-1500x844.jpg');">
    <div class="hero__content">
      <h1>Moyo is a design and animation studio. We make your product, services or company personality as inspiring to others as it is to you.</h1>
    </div>
  </section>

  <!-- Portfolio Showcase -->
  <section class="section section--dark" style="padding: 8px;">
    <div class="portfolio-grid">
      <a href="animation/microdel.html" class="portfolio-grid__item"><img src="images/FishFarm_min.jpg" alt="Microdel" loading="lazy"></a>
      <a href="branding/grsee.html" class="portfolio-grid__item"><img src="images/Branding_gallery_0010_Logo-min.jpg" alt="GRSee Branding" loading="lazy"></a>
      <a href="animation/hanson.html" class="portfolio-grid__item"><img src="images/Hanson_Arie-min.jpg" alt="Hanson" loading="lazy"></a>
      <a href="branding/iai.html" class="portfolio-grid__item"><img src="images/image_4-min-1030x579.jpg" alt="IAI" loading="lazy"></a>
      <a href="animation/the-holon-theater.html" class="portfolio-grid__item"><img src="images/holon.png" alt="Holon Theater" loading="lazy"></a>
      <a href="branding/ernest-and-young.html" class="portfolio-grid__item"><img src="images/Branding_gallery_0004.jpg" alt="Ernest and Young" loading="lazy"></a>
      <a href="animation/the-last-band-in-lebanon.html" class="portfolio-grid__item"><img src="images/image_3-min.jpg" alt="The Last Band in Lebanon" loading="lazy"></a>
      <a href="branding/ligdol-im-hateva.html" class="portfolio-grid__item"><img src="images/Branding_gallery_0022_catalog-min.jpg" alt="Ligdol im Hateva" loading="lazy"></a>
    </div>
  </section>

  <!-- What We Do -->
  <section class="section services">
    <div class="container">
      <h2 class="text-center gold">What we do</h2>
      <img src="images/lines-color_0001_line-copy-14.png" alt="" class="deco-line">
      <div class="grid grid--4">
        <div class="service-card">
          <h3>Concept and Storyboarding</h3>
          <img src="images/lines-color_H_0002_line-copy-13.png" alt="" class="deco-line">
          <p>Visualize any concept or emotion you want to bring across with ease and precision. We have the experience and expertise to create a spectacular story you can show your audience.</p>
        </div>
        <div class="service-card">
          <h3>2D Animation</h3>
          <img src="images/lines-color_H_0003_line-copy-12.png" alt="" class="deco-line">
          <p>Make stories that save time and effort with customers and new businesses. We will nail that message you want with motion graphics. Complicated concepts transformed into marveling clients.</p>
        </div>
        <div class="service-card">
          <h3>3D Animation</h3>
          <img src="images/lines-color_H_0004_line-copy-11.png" alt="" class="deco-line">
          <p>Films made to communicate with crowds or individuals. High-quality models telling your spectacular stories. Whether by film or via VR &amp; AR production, rocket your presence into market awareness.</p>
        </div>
        <div class="service-card">
          <h3>Branding</h3>
          <img src="images/lines-color_H_0000_line-copy-15.png" alt="" class="deco-line">
          <p>Your company language graphically designed for success — fonts, forms and colors all focused on elevating you from the crowd. Websites, business cards, letterheads, logos and presentation elements.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Use Cases -->
  <section class="section section--blue">
    <div class="container">
      <h2 class="text-center">Use Cases</h2>
      <img src="images/lines-color_0003_line-copy-12.png" alt="" class="deco-line">
      <p class="text-center" style="margin-bottom: 30px;">Find out what is happening at our company</p>
      <div class="slider">
        <div class="slider__track">
          <div class="slider__slide">
            <div class="slider__image"><img src="images/FishFarm_min-495x400.jpg" alt="Microdel" loading="lazy"></div>
            <div class="slider__text">
              <h3>Microdel LTD</h3>
              <p>Entrepreneurship project management — sea dream fisheries</p>
            </div>
          </div>
          <div class="slider__slide">
            <div class="slider__image"><img src="images/image_5-min-495x400.jpg" alt="GRSee" loading="lazy"></div>
            <div class="slider__text">
              <h3>GRSee</h3>
              <p>Cyber software</p>
            </div>
          </div>
          <div class="slider__slide">
            <div class="slider__image"><img src="images/image_1-min-495x400.jpg" alt="Bio-Nexus" loading="lazy"></div>
            <div class="slider__text">
              <h3>Bio-Nexus</h3>
              <p>Software process efficiency solutions</p>
            </div>
          </div>
        </div>
        <div class="slider__dots">
          <button class="slider__dot active" aria-label="Slide 1"></button>
          <button class="slider__dot" aria-label="Slide 2"></button>
          <button class="slider__dot" aria-label="Slide 3"></button>
        </div>
      </div>
    </div>
  </section>

${contactSectionHTML()}`;
  return pageShell('Home', 'Home', body);
}

function buildPortfolioPage(title, activePage, projects, category) {
  const gridItems = projects.map(p => {
    const thumb = p.thumb || 'logo_moyo_white-min.png';
    return `      <a href="${category}/${p.slug}.html" class="portfolio-grid__item"><img src="images/${esc(thumb)}" alt="${esc(p.title)}" loading="lazy"></a>`;
  }).join('\n');

  const body = `
  <section class="hero hero--short" style="background-image: url('images/Logo-Mockup-min.jpg');">
    <div class="hero__content">
      <h1 class="gold">${esc(title)}</h1>
    </div>
  </section>

  <section class="section section--dark" style="padding: 8px;">
    <div class="portfolio-grid">
${gridItems}
    </div>
  </section>

${contactSectionHTML()}`;
  return pageShell(title, activePage, body);
}

function buildContactPage() {
  const clientLogos = [
    'Logos_0005_iai-BW-min.png', 'Logos_0002_Yes-BW-min.png', 'Latet-BW-min.png',
    'Focus-BW-min.png', 'Logos_0000_Hot-BW-min.png', 'Logos_0010_FP-BW-min.png',
    'Logos_0009_TBX-BW-min.png', 'Logos_0011_Rafael-BW-min.png', 'Logos_0008_Bio-nexus-BW-min.png',
    'Tnuva-BW-min.png', 'Logos_0001_Kenes-BW-min.png', 'Logos_0003_covertix-BW-min.png',
    'Logos_0006_grsee-BW-min.png', 'Logos_0007_matah-BW-min.png', 'Logos_0004_avidor-bw-min.png'
  ];

  const body = `
  <!-- Hero -->
  <section class="hero hero--short" style="background-image: url('images/Logo-Mockup-min.jpg');">
  </section>

  <!-- Who We Are -->
  <section class="section section--dark">
    <div class="container">
      <h2 class="text-center gold">Who we are</h2>
      <img src="images/lines-color_0000_line-copy-15-min.png" alt="" class="deco-line">
      <div class="grid grid--2" style="max-width: 700px; margin: 40px auto 0;">
        <div class="team-member">
          <img src="images/Hanan-min.jpg" alt="Hanan Liberman" class="team-member__photo">
          <h3 class="white">Hanan Liberman</h3>
          <h4>Co-Founder</h4>
          <img src="images/lines-color_H_0003_line-copy-12.png" alt="" class="deco-line" style="max-width: 80px;">
          <p>14 years as an animator, project manager and producer in visual content creation.</p>
        </div>
        <div class="team-member">
          <img src="images/Meital-min.jpg" alt="Meital Meshullam" class="team-member__photo">
          <h3 class="white">Meital Meshullam</h3>
          <h4>Co-Founder</h4>
          <img src="images/lines-color_H_0004_line-copy-11.png" alt="" class="deco-line" style="max-width: 80px;">
          <p>7 years in the production industry involved in projects such as with IAI.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section class="section section--dark" style="padding-top: 0;">
    <div class="container">
      <h2 class="text-center gold">What our clients say about us</h2>
      <img src="images/lines-color_0000_line-copy-15-min.png" alt="" class="deco-line">
      <div class="testimonials" style="margin-top: 30px;">
        <div class="testimonial active">
          <blockquote>"...sales pitch in the span of a 2 minute film. Excitement and my message both infused into the crowd together."</blockquote>
          <cite>Ztiki Fuchs, Bio-Nexus</cite>
        </div>
        <div class="testimonial">
          <blockquote>"...at Moyo we got a 1 stop shop, we love the results and are proud of our rebrand."</blockquote>
          <cite>Iftah Shapira, GRSee</cite>
        </div>
        <div class="testimonial">
          <blockquote>"...for our ambitious funding round we needed a unique and attractive visual tool. We are proud of 7 million USD investment it helped us attain and show it at every investment event we stage."</blockquote>
          <cite>Gabi Wilkenson, Microdel</cite>
        </div>
      </div>
      <div class="slider__dots" style="margin-top: 20px;">
        <button class="testimonial-dot slider__dot active" aria-label="Testimonial 1"></button>
        <button class="testimonial-dot slider__dot" aria-label="Testimonial 2"></button>
        <button class="testimonial-dot slider__dot" aria-label="Testimonial 3"></button>
      </div>
    </div>
  </section>

  <!-- Our Clients -->
  <section class="section section--dark" style="padding-top: 0;">
    <div class="container">
      <h2 class="text-center gold">Our Clients</h2>
      <img src="images/lines-color_0000_line-copy-15-min.png" alt="" class="deco-line">
      <div class="client-logos" style="margin-top: 30px;">
        ${clientLogos.map(l => `<img src="images/${l}" alt="Client logo" loading="lazy">`).join('\n        ')}
      </div>
    </div>
  </section>

${contactSectionHTML()}`;
  return pageShell('Contact', 'Contact', body);
}

function buildProjectPage(project, category) {
  const pathPrefix = '../';
  const heroStyle = project.heroImage
    ? `background-image: url('${pathPrefix}images/${esc(project.heroImage)}');`
    : `background-color: #0b1e43;`;

  const backLink = category === 'animation' ? 'animation.html' : 'branding.html';
  const backLabel = category === 'animation' ? 'Animation' : 'Branding';

  const videosHTML = project.videos.map(v =>
    `<div class="video-embed"><iframe src="${esc(v)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`
  ).join('\n      ');

  const galleryHTML = project.gallery.length > 0
    ? `<div class="project-gallery">${project.gallery.map(g =>
        `\n        <img src="${pathPrefix}images/${esc(g)}" alt="${esc(project.title)}" data-lightbox="${pathPrefix}images/${esc(g)}" loading="lazy">`
      ).join('')}\n      </div>` : '';

  const metaItems = [];
  if (project.client) metaItems.push(`<dt>Client</dt><dd>${esc(project.client)}</dd>`);
  if (project.project) metaItems.push(`<dt>Project</dt><dd>${esc(project.project)}</dd>`);
  if (project.technique) metaItems.push(`<dt>Technique</dt><dd>${esc(project.technique)}</dd>`);
  if (project.link) metaItems.push(`<dt>Link</dt><dd><a href="${esc(project.link)}" target="_blank" rel="noopener">${esc(project.link.replace(/^https?:\/\//, ''))}</a></dd>`);

  const fullTitle = project.subtitle ? `${project.title} — ${project.subtitle}` : project.title;

  const body = `
  <section class="hero hero--project" style="${heroStyle}">
    <div class="hero__content">
      <h1 class="gold">${esc(fullTitle)}</h1>
    </div>
  </section>

  <section class="section section--dark">
    <div class="container">
      <a href="${pathPrefix}${backLink}" class="back-link">&larr; Back to ${backLabel}</a>
      <div class="project-content">
        <div class="project-description">
          <p>${esc(project.description)}</p>
          ${videosHTML}
          ${galleryHTML}
        </div>
        <div class="project-meta">
          <dl>${metaItems.join('\n            ')}</dl>
        </div>
      </div>
    </div>
  </section>

${contactSectionHTML(pathPrefix)}`;
  return pageShell(fullTitle, backLabel, body, pathPrefix);
}

// ============================================================
// BUILD
// ============================================================

console.log('Building MOYO Productions static site...');

// Homepage
fs.writeFileSync(path.join(SITE_DIR, 'index.html'), buildHomepage());
console.log('  index.html');

// Animation portfolio
fs.writeFileSync(path.join(SITE_DIR, 'animation.html'), buildPortfolioPage('Animation', 'Animation', animationProjects, 'animation'));
console.log('  animation.html');

// Branding portfolio
fs.writeFileSync(path.join(SITE_DIR, 'branding.html'), buildPortfolioPage('Branding', 'Branding', brandingProjects, 'branding'));
console.log('  branding.html');

// Contact / About
fs.writeFileSync(path.join(SITE_DIR, 'contact.html'), buildContactPage());
console.log('  contact.html');

// Animation project pages
fs.mkdirSync(path.join(SITE_DIR, 'animation'), { recursive: true });
animationProjects.forEach(p => {
  fs.writeFileSync(path.join(SITE_DIR, 'animation', `${p.slug}.html`), buildProjectPage(p, 'animation'));
  console.log(`  animation/${p.slug}.html`);
});

// Branding project pages
fs.mkdirSync(path.join(SITE_DIR, 'branding'), { recursive: true });
brandingProjects.forEach(p => {
  fs.writeFileSync(path.join(SITE_DIR, 'branding', `${p.slug}.html`), buildProjectPage(p, 'branding'));
  console.log(`  branding/${p.slug}.html`);
});

const total = 4 + animationProjects.length + brandingProjects.length;
console.log(`\nDone! ${total} pages generated.`);
