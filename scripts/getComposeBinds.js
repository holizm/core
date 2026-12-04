export default content => [...content.matchAll(/^[ \t]*- type: bind\n[ \t]+source: (\/.*)\n[ \t]+target: (\/.*)$/gm)].map(match => {
    const bind = {
        source: match[1],
        target: match[2],
    }
    return bind
})
