import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import PrivacyPage   from "../pages/PrivacyPage";
import TermsPage from "../pages/TermsAndConditions";
import AppLayout from './AppLayout';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import MainPage from '../pages/MainPage';
import ContactsPage from '../pages/ContactsPage';
import AboutPage from '../pages/AboutPage';
import EmptyList from '../pages/Sections/EmptyListSection';
import CollectionsPage from "../pages/CollectionsPages";
import SingleCardPage from "../pages/SingleCardPage";
import GalleryPage from "../pages/GalleryPages";

export const router = createBrowserRouter(
  [
      {
          path: '/',
          element: <AppLayout />,
          errorElement: <ErrorPage />,
          children: [
              {
                  index: true,
                  element: <MainPage />,
              },
              {
                  path: 'shop',
                  element: <MainPage />,
              },
              {
                  path: 'gallery',
                  element: <GalleryPage />,
              },
              {
                  path: 'collections',
                  element: <CollectionsPage />,
              },
              {
                  path: 'collections/:id',
                  element: <SingleCardPage />,
              },
              {
                  path: 'contact',
                  element: <ContactsPage />,
              },
              {
                  path: 'about',
                  element: <AboutPage />,
              },
              {
                  path: 'success',
                  element: <EmptyList />,
              },
              {
                  path: 'privacy-policy',
                  element: <PrivacyPage />,
              },
              {
                  path: 'terms-and-conditions',
                  element: <TermsPage />,
              }
          ],
      }
  ],
  {
      basename: "/Car-shop",
  }
);
