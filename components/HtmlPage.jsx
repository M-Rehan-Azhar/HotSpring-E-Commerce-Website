"use client";

import { useEffect } from 'react';
import { initializeAssignmentInteractions } from '../lib/interactions';

export default function HtmlPage({ html }) {
  useEffect(() => {
    return initializeAssignmentInteractions();
  }, [html]);

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
