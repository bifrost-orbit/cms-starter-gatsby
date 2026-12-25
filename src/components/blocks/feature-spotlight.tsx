import { RichText, type BlockProps } from '@bifrost-orbit-cms/sdk/react'
import { GatsbyImage } from 'gatsby-plugin-image'
import { cmsImageStyle, getCmsImageData } from 'gatsby-source-cms-orbit'

export function FeatureSpotlight({ block, slots }: BlockProps<'featureSpotlight'>) {
  const image = getCmsImageData(block.image, { layout: 'constrained', width: 960 })
  return (
    <section data-cms-id={block.id} className="spotlight">
      {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
      <h2>{block.heading}</h2>
      <RichText value={block.body} />
      {image && block.image ? <GatsbyImage image={image} alt={block.image.alt} imgStyle={cmsImageStyle(block.image)} /> : null}
      {slots.action}
    </section>
  )
}
