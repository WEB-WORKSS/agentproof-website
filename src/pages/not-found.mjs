import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/404.html',
  file: '404.html',
  noindex: true,
  title: 'Page not found',
  description: `This page doesn't exist on the ${c.name} website.`,
  body: `
<section class="notfound">
  <div class="container narrow">
    <div class="code" aria-hidden="true">4<span>0</span>4</div>
    <h1>No record of this page.</h1>
    <p class="lede" style="margin:0 auto 28px">We traced every route and this one has no transactions on file. It may have moved, or the link may be wrong.</p>
    <div class="btn-row" style="justify-content:center">
      <a class="btn btn-primary" href="/">Go to the home page ${icon('arrow')}</a>
      <a class="btn btn-line" href="/demo/">Try the live demo</a>
    </div>
    <p class="mt-3 muted">Looking for something specific? <a class="text-link" href="/product/">Product</a> · <a class="text-link" href="/pricing/">Pricing</a> · <a class="text-link" href="/contact/">Contact</a></p>
  </div>
</section>
`
});
