//Document Imports
import Page from './documents/page'
import Identity from './documents/identity'

// Object Imports
import CustomImage from './objects/customImage'
import Info from './objects/info'
import Section from './objects/section'
import SEO from './objects/seo'
import Socials from './objects/social'

//Interface Imports
import type { CustomImage as CustomImageInterface } from '@interfaces/customImage'
import type { Identity as IdentityInterface } from '@interfaces/identity'
import type { Info as InfoInterface } from '@interfaces/info'
import type { Page as PageInterface } from '@interfaces/page'
import type { Section as SectionInterface } from '@interfaces/section'
import type { SEO as SEOInterface } from '@interfaces/seo'

const documentTypes = [Page]

const objectTypes = [CustomImage, Info, Section, SEO]

export const schemaTypes = [...documentTypes, ...objectTypes]

export type {
  CustomImageInterface,
  IdentityInterface,
  InfoInterface,
  PageInterface,
  SectionInterface,
  SEOInterface
}
