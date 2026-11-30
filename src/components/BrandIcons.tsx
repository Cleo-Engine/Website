import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const base = ({ size = 20, ...rest }: IconProps) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'currentColor',
  'aria-hidden': true,
  ...rest,
})

export function WindowsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d='M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z' />
    </svg>
  )
}

/** A penguin, for Linux. */
export function LinuxIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        fillRule='evenodd'
        d='M12 2c-2.3 0-3.9 1.9-3.9 4.6 0 1.3.2 2.1-.4 3.2C6.5 11.8 5 14 5 16.7c0 1 .3 2 .8 2.8l-.9.7c-.5.4-.3 1.2.4 1.3l2.2.4c.6.1 1.1-.2 1.4-.7.9.4 2 .6 3.1.6s2.2-.2 3.1-.6c.3.5.8.8 1.4.7l2.2-.4c.7-.1.9-.9.4-1.3l-.9-.7c.5-.8.8-1.8.8-2.8 0-2.7-1.5-4.9-2.7-6.9-.6-1.1-.4-1.9-.4-3.2C15.9 3.9 14.3 2 12 2Zm0 8.4c-1.9 0-3.3 2.4-3.3 5.1S10.1 20 12 20s3.3-1.8 3.3-4.5-1.4-5.1-3.3-5.1ZM10.6 5.4a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm2.8 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z'
      />
      <path d='M10.7 7.9 12 7.3l1.3.6-1.3.9z' />
    </svg>
  )
}

export function GithubIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d='M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3' />
    </svg>
  )
}
