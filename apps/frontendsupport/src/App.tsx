import './global.css';
import 'react-loading-skeleton/dist/skeleton.css';

import { ApplicationLayout } from '@cutting/component-library';
import { FormContextProvider } from '@cutting/react-hook-form-components';
import { lazy, StrictMode, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';

import { AboutSkeleton } from './components/Fallback/AboutSkeleton';
import { ContactSkeleton } from './components/Fallback/ContactSkeleton';
import { EmailConfirmationSkeleton } from './components/Fallback/EmailConfirmationSkeleton';
import { PostsSkeleton } from './components/Fallback/PostsSkeleton';
import { TestimonialsSkeleton } from './components/Fallback/TestimonialsSkeleton';
import { Header } from './components/Header/Header';
import { contactFormProps } from './constants';
import { SiteFooter } from './design/SiteFooter';
import { SitePage } from './design/SitePage';
import Home from './routes/_index';
import NotFound from './routes/not-found';
import Testimonials from './routes/testimonials';

const About = lazy(() => import('./routes/about'));
const Contact = lazy(() => import('./routes/contact'));
const EmailConfirmation = lazy(() => import('./routes/email.confirmation'));
const Posts = lazy(() => import('./routes/posts'));
const PostsIndex = lazy(() => import('./routes/posts._index'));
const PostSlug = lazy(() => import('./routes/posts.$slug'));

export function MainRoutes(): React.JSX.Element {
  return (
    <ApplicationLayout theme="supportTheme" headerAriaLabel="Frontend Rescue" header={<Header />}>
      <FormContextProvider {...contactFormProps}>
        <SitePage>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/about"
              element={
                <Suspense fallback={<AboutSkeleton />}>
                  <About />
                </Suspense>
              }
            />
            <Route
              path="/contact"
              element={
                <Suspense fallback={<ContactSkeleton />}>
                  <Contact />
                </Suspense>
              }
            />
            <Route
              path="/email/confirmation"
              element={
                <Suspense fallback={<EmailConfirmationSkeleton />}>
                  <EmailConfirmation />
                </Suspense>
              }
            />
            <Route
              path="/posts"
              element={
                <Suspense fallback={<PostsSkeleton />}>
                  <Posts />
                </Suspense>
              }
            >
              <Route
                index
                element={
                  <Suspense fallback={<PostsSkeleton />}>
                    <PostsIndex />
                  </Suspense>
                }
              />
              <Route
                path=":slug"
                element={
                  <Suspense fallback={<PostsSkeleton />}>
                    <PostSlug />
                  </Suspense>
                }
              />
            </Route>

            <Route
              path="/testimonials"
              element={
                <Suspense fallback={<TestimonialsSkeleton />}>
                  <Testimonials />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <SiteFooter />
        </SitePage>
      </FormContextProvider>
    </ApplicationLayout>
  );
}

export function App(): React.JSX.Element {
  return (
    <StrictMode>
      <BrowserRouter>
        <MainRoutes />
      </BrowserRouter>
    </StrictMode>
  );
}
