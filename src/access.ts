import type { Access, FieldAccess } from 'payload'

export const isAdmin: Access = ({ req }) => req.user?.role === 'admin'
export const isAdminField: FieldAccess = ({ req }) => req.user?.role === 'admin'
export const isStaff: Access = ({ req }) => Boolean(req.user)
export const anyone: Access = () => true
export const publishedOrStaff: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }
export const selfOrAdmin: Access = ({ req }) =>
  !req.user ? false : req.user.role === 'admin' ? true : { id: { equals: req.user.id } }
