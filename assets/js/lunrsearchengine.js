---
layout: null
sitemap: false
---

{% assign counter = 0 %}
var documents = [{% for page in site.pages %}{% if page.categories contains "Welcome" or page.categories contains "404" %}{% else %}{
    "id": {{ counter }},
    "url": "{{ site.url }}{{ site.baseurl }}{{ page.url }}",
    "title": "{{ page.categories }} - {{ page.title }}",
    "body": "{{ page.content | markdownify | replace: '.', '. ' | replace: '</h2>', ': ' | replace: '</h3>', ': ' | replace: '</h4>', ': ' | replace: '</p>', ' ' | strip_html | strip_newlines | replace: '  ', ' ' | replace: '"', ' ' }}"{% assign counter = counter | plus: 1 %}
    }{% if forloop.last %}{% else %}, {% endif %}{% endif %}{% endfor %}];

var idx = lunr(function () {
    this.ref('id')
    this.field('title')
    this.field('body')

    documents.forEach(function (doc) {
        this.add(doc)
    }, this)
});

// Escape text before inserting it into HTML, so a search term (or a
// document title/body/url) containing markup is shown as text, never
// executed as HTML. Used for every value interpolated into innerHTML.
function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function lunr_search(term) {
    var resultsEl = document.getElementById('lunrsearchresults');
    resultsEl.style.display = 'block';
    document.body.classList.add('modal-open');

    resultsEl.innerHTML = '<div id="resultsmodal" class="modal fade show d-block"  tabindex="-1" role="dialog" aria-labelledby="resultsmodal"> <div class="modal-dialog shadow-lg" role="document"> <div class="modal-content"> <div class="modal-header" id="modtit"> <button type="button" class="close" id="btnx" data-dismiss="modal" aria-label="Close"> &times; </button> </div> <div class="modal-body"> <ul class="mb-0"> </ul>    </div> <div class="modal-footer"><button id="btnx" type="button" class="btn btn-danger btn-sm" data-dismiss="modal">Close</button></div></div> </div></div>';
    if(term) {
        document.getElementById('modtit').innerHTML = "<h5 class='modal-title'>Search results for '" + escapeHtml(term) + "'</h5>" + document.getElementById('modtit').innerHTML;
        //put results on the screen.
        var results = idx.search(term);
        var listHtml = '';
        if(results.length>0){
            //console.log(idx.search(term));
            //if results
            for (var i = 0; i < results.length; i++) {
                // more statements
                var ref = results[i]['ref'];
                var url = escapeHtml(documents[ref]['url']);
                var title = escapeHtml(documents[ref]['title']);
                var body = escapeHtml(documents[ref]['body'].substring(0,160)+'...');
                listHtml += "<li class='lunrsearchresult'><a href='" + url + "'><span class='title'>" + title + "</span><br /><small><span class='body'>"+ body +"</span><br /><span class='url'>"+ url +"</span></small></a></li>";
            }
        } else {
            listHtml = "<li class='lunrsearchresult'>Sorry, no results found. Close & try a different search.</li>";
        }
        document.querySelectorAll('#lunrsearchresults ul')[0].innerHTML = listHtml;
    }
    return false;
}

// This file loads in the page <head> area (via the search include in the
// nav), before jQuery is loaded at the end of the body, so use plain DOM
// APIs here instead of $.
document.addEventListener('DOMContentLoaded', function () {
    // Submit handler for the search form (replaces the inline onSubmit
    // in _includes/search-lunr.html). Same behaviour: run lunr_search
    // with the input value and prevent the default form submit.
    var form = document.querySelector('.bd-search');
    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            lunr_search(document.getElementById('lunrsearch').value);
        });
    }

    // Close button(s) inside the search results modal.
    var resultsEl = document.getElementById('lunrsearchresults');
    if (resultsEl) {
        resultsEl.addEventListener('click', function (event) {
            if (event.target && event.target.id === 'btnx') {
                resultsEl.style.display = 'none';
                document.body.classList.remove('modal-open');
            }
        });
    }
});
