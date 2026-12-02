import { TOWNS, CLINIC } from './towns';
import { CONTENT_UPDATED } from './reviewers';
import { CLINIC_INFO } from './clinic';
import { SITE_URL, HTML_LANG, absoluteUrl, pathFor, type Lang, type TownKey } from '../i18n/routes';

/**
 * Structured data for a town landing page. The clinic stays where it is (no
 * fake local address in each town): the town is the `areaServed` of a dental
 * Service provided by the Dentist entity defined in Layout.astro, delivered at
 * the clinic in San José de Valderas (Alcorcón). FAQ and breadcrumbs are
 * emitted by their own components.
 */

/** Districts that are part of a larger city rather than towns of their own. */
const DISTRICT_OF: Partial<Record<TownKey, string>> = {
  valderas: 'Alcorcón',
  aluche: 'Madrid',
};

export const townSchema = (opts: { town: TownKey; lang: Lang; title: string; description: string; serviceName: string }) => {
  const town = TOWNS[opts.town];
  const url = absoluteUrl(pathFor(opts.town, opts.lang));
  const main = town.routes[0];
  const parentCity = DISTRICT_OF[opts.town];
  const place = {
    '@type': parentCity ? 'Place' : 'City',
    '@id': `${SITE_URL}/#place-${town.key}`,
    name: town.name,
    geo: { '@type': 'GeoCoordinates', latitude: town.lat, longitude: town.lon },
    containedInPlace: parentCity
      ? { '@type': 'City', name: parentCity, containedInPlace: { '@type': 'AdministrativeArea', name: 'Comunidad de Madrid, España' } }
      : { '@type': 'AdministrativeArea', name: 'Comunidad de Madrid, España' },
  };
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: opts.title,
        description: opts.description,
        inLanguage: HTML_LANG[opts.lang],
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#dentist` },
        mainEntity: { '@id': `${url}#service` },
        spatialCoverage: { '@id': place['@id'] },
        audience: { '@type': 'PeopleAudience', geographicArea: { '@id': place['@id'] } },
        dateModified: CONTENT_UPDATED,
      },
      place,
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: opts.serviceName,
        serviceType: 'Dentistry',
        provider: { '@id': `${SITE_URL}/#dentist` },
        areaServed: { '@id': place['@id'] },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: url,
          servicePhone: { '@type': 'ContactPoint', telephone: CLINIC_INFO.phoneE164, availableLanguage: ['es', 'en'] },
          serviceLocation: {
            '@type': 'Place',
            name: CLINIC_INFO.name,
            address: {
              '@type': 'PostalAddress',
              streetAddress: CLINIC_INFO.street,
              addressLocality: CLINIC_INFO.city,
              postalCode: CLINIC_INFO.postalCode,
              addressRegion: CLINIC_INFO.region,
              addressCountry: 'ES',
            },
            geo: { '@type': 'GeoCoordinates', latitude: CLINIC.lat, longitude: CLINIC.lon },
          },
        },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'distanceKm', value: main.km },
          { '@type': 'PropertyValue', name: 'drivingTimeMinutes', value: main.min },
        ],
      },
    ],
  });
};
