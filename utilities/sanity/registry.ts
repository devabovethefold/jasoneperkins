//Document Imports
import Page from './documents/page'
import Identity from './documents/identity'
import SeoPerson from './entities/seoPerson'
import SeoService from './entities/seoService'
import SeoLocation from './entities/seoLocation'
import Review from './entities/review'

// Object Imports
import CustomImage from './objects/customImage'
import Info from './objects/info'
import Section from './objects/section'
import SEO from './objects/seo'
import Socials from './objects/social'
import Address from './objects/address'
import Hours from './objects/hours'
import BreadcrumbItem from './objects/breadcrumbItem'
import FaqItem from './objects/faqItem'
import QaItem from './objects/qaItem'
import StepItem from './objects/stepItem'
import ListItem from './objects/listItem'
import SeoGeoCoordinates from './objects/seoGeoCoordinates'
import SeoAggregateRating from './objects/seoAggregateRating'

//Interface Imports
import type { CustomImage as CustomImageInterface } from '@interfaces/customImage'
import type { Identity as IdentityInterface } from '@interfaces/identity'
import type { Info as InfoInterface } from '@interfaces/info'
import type { Page as PageInterface } from '@interfaces/page'
import type { Section as SectionInterface } from '@interfaces/section'
import type { SEO as SEOInterface } from '@interfaces/seo'

const documentTypes = [
  Page,
  Identity,
  SeoPerson,
  SeoService,
  SeoLocation,
  Review
]

const objectTypes = [
  CustomImage,
  Info,
  Section,
  SEO,
  Socials,
  Address,
  Hours,
  BreadcrumbItem,
  FaqItem,
  QaItem,
  StepItem,
  ListItem,
  SeoGeoCoordinates,
  SeoAggregateRating
]

export const schemaTypes = [...documentTypes, ...objectTypes]

export type {
  CustomImageInterface,
  IdentityInterface,
  InfoInterface,
  PageInterface,
  SectionInterface,
  SEOInterface
}
