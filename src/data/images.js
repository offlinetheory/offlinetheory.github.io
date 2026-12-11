import infrastructure240 from '../assets/images/thumb-infrastructure-240.webp'
import infrastructure480 from '../assets/images/thumb-infrastructure-480.webp'
import patch240 from '../assets/images/thumb-patch-240.webp'
import patch480 from '../assets/images/thumb-patch-480.webp'
import privacy240 from '../assets/images/thumb-privacy-240.webp'
import privacy480 from '../assets/images/thumb-privacy-480.webp'
import surveillance240 from '../assets/images/thumb-surveillance-240.webp'
import surveillance480 from '../assets/images/thumb-surveillance-480.webp'
import msOutage480 from '../assets/images/cover-microsoft-outage-480.webp'
import msOutage960 from '../assets/images/cover-microsoft-outage-960.webp'
import msOutage1536 from '../assets/images/cover-microsoft-outage-1536.webp'
import passwordManagers480 from '../assets/images/cover-password-managers-480.webp'
import passwordManagers960 from '../assets/images/cover-password-managers-960.webp'
import passwordManagers1536 from '../assets/images/cover-password-managers-1536.webp'
import briefEp001480 from '../assets/images/cover-security-briefs-ep001-480.webp'
import briefEp001960 from '../assets/images/cover-security-briefs-ep001-960.webp'
import briefEp0011320 from '../assets/images/cover-security-briefs-ep001-1320.webp'
import briefEp002480 from '../assets/images/cover-security-briefs-ep002-480.webp'
import briefEp002960 from '../assets/images/cover-security-briefs-ep002-960.webp'
import briefEp0021320 from '../assets/images/cover-security-briefs-ep002-1320.webp'
import briefEp003480 from '../assets/images/cover-security-briefs-ep003-480.webp'
import briefEp003960 from '../assets/images/cover-security-briefs-ep003-960.webp'
import briefEp0031320 from '../assets/images/cover-security-briefs-ep003-1320.webp'
import stateSystems480 from '../assets/images/cover-michigan-state-systems-480.webp'
import stateSystems960 from '../assets/images/cover-michigan-state-systems-960.webp'
import stateSystems1536 from '../assets/images/cover-michigan-state-systems-1536.webp'
import { SEO_COVERS } from './covers.js'

export const THUMBS = {
  infrastructure: { src: infrastructure240, srcSet: `${infrastructure240} 240w, ${infrastructure480} 480w`, alt: 'Halftone illustration of a telecom tower and a concrete building beneath a large red sun' },
  patch: { src: patch240, srcSet: `${patch240} 240w, ${patch480} 480w`, alt: 'Halftone illustration of a vintage CRT computer with a bandage cross on its dark screen' },
  privacy: { src: privacy240, srcSet: `${privacy240} 240w, ${privacy480} 480w`, alt: 'Halftone illustration of a person wearing headphones beside a wall-mounted CCTV camera, framed by red corner brackets' },
  surveillance: { src: surveillance240, srcSet: `${surveillance240} 240w, ${surveillance480} 480w`, alt: 'Halftone illustration of CCTV cameras mounted on a pole above a building, beneath a large red sun' },
  msOutage: { src: msOutage960, srcSet: `${msOutage480} 480w, ${msOutage960} 960w, ${msOutage1536} 1536w`, wide: true, width: SEO_COVERS.msOutage.width, height: SEO_COVERS.msOutage.height, alt: SEO_COVERS.msOutage.alt },
  passwordManagers: { src: passwordManagers960, srcSet: `${passwordManagers480} 480w, ${passwordManagers960} 960w, ${passwordManagers1536} 1536w`, wide: true, width: SEO_COVERS.passwordManagers.width, height: SEO_COVERS.passwordManagers.height, alt: SEO_COVERS.passwordManagers.alt },
  // Security Briefs title cards are 16:9 video frames. List rows use the
  // same 16:9 image at a 16:9 thumb size, so the full card fits with no
  // bars and no crop. (An earlier 5:4 letterboxed list thumb was removed:
  // the bars read as a rendering error, and a straight 5:4 crop clips the
  // title text.)
  securityBriefsEp001: { src: briefEp001960, srcSet: `${briefEp001480} 480w, ${briefEp001960} 960w, ${briefEp0011320} 1320w`, wide: true, width: 1320, height: 743, alt: 'Black-and-white title card: a fish hook tears through an envelope beside a letter. EP. 001, PHISHING. The hook that steals your data.' },
  securityBriefsEp002: { src: briefEp002960, srcSet: `${briefEp002480} 480w, ${briefEp002960} 960w, ${briefEp0021320} 1320w`, wide: true, width: 1320, height: 743, alt: 'Black-and-white title card: a vintage telephone handset hangs by its coiled cord. EP. 002, SOCIAL ENGINEERING. The voice on the other end.' },
  securityBriefsEp003: { src: briefEp003960, srcSet: `${briefEp003480} 480w, ${briefEp003960} 960w, ${briefEp0031320} 1320w`, wide: true, width: 1320, height: 743, alt: 'Black-and-white title card: a key stands upright among padlocks and chains. EP. 003, PASSWORD REUSE. One password. Everything.' },
  michiganStateSystems: { src: stateSystems960, srcSet: `${stateSystems480} 480w, ${stateSystems960} 960w, ${stateSystems1536} 1536w`, wide: true, width: SEO_COVERS.michiganStateSystems.width, height: SEO_COVERS.michiganStateSystems.height, alt: SEO_COVERS.michiganStateSystems.alt },
}
