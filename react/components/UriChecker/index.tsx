/* eslint no-unused-vars: 0 */
import type { ReactNode } from 'react'
import React, { useMemo } from 'react'
import { useRuntime } from 'vtex.render-runtime'
import './global.css'

type Rule = 'include' | 'exclude'

interface UriCheckerProps {
  uris: string[]
  rule?: Rule
  children: ReactNode
}

const UriChecker = ({ uris, rule = 'include', children }: UriCheckerProps) => {
  const { route } = useRuntime()

  const hasMatch = useMemo(() => {
    if (!Array.isArray(uris) || uris.length === 0) {
      return false
    }

    return uris.some((uri) => route?.path?.includes(uri))
  }, [route?.path, uris])

  const shouldRender = rule === 'include' ? hasMatch : !hasMatch

  if (!shouldRender) {
    return null
  }

  return <div className="wrapper">{children}</div>
}

UriChecker.schema = {
  title: 'Link Checker',
  description: 'Renders a block based on the current URL',
  type: 'object',
  properties: {
    uris: {
      title: 'URIs',
      description: 'List of paths that will be validated against the current URL',
      type: 'array',
      items: {
        type: 'string',
        title: 'Path',
        default: '/',
      },
      default: [],
    },
    rule: {
      title: 'Link rule',
      description:
        'Include: renders if the URL contains any of the specified paths | Exclude: renders nothing if the URL contains any of the specified paths',
      type: 'string',
      enum: ['include', 'exclude'],
      enumNames: ['Include', 'Exclude'],
      default: 'include',
    },
  },
}

export default UriChecker
