MonePro same-domain website update

Upload the site files and folders into the existing publishing location of
rickplutchak/monepro-website. Keep the monepro.com custom-domain setting and
the existing CNAME file. The other three GitHub repositories can stay in place.

Public pages after deploying this package:
- https://monepro.com/
- https://monepro.com/mortgage-calculator/
- https://monepro.com/reviews/
- https://monepro.com/2027-conforming-limits/

The site navigation uses relative links. For a local preview of directory
links, serve the extracted directory over HTTP (for example, run
python -m http.server 8000 there and open http://localhost:8000/).
